import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import {
  computeConfiguratorSummary,
  KICKOFF_FEE_ZAR,
  sanitizeModuleIds,
  type IndustryPresetId,
} from "@/lib/data/configurator-modules";

const VALID_PRESETS = new Set<IndustryPresetId>(["salon", "lender", "auto", "service", "custom"]);

function generateRefCode(): string {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const bytes = new Uint8Array(4);
  crypto.getRandomValues(bytes);
  let code = "";
  for (let i = 0; i < bytes.length; i++) {
    code += alphabet[bytes[i] % alphabet.length];
  }
  return `SL-BP-${code}`;
}

function cleanText(val: unknown, max: number): string {
  if (typeof val !== "string") return "";
  return val.trim().slice(0, max);
}

async function ensureTable(db: D1Database) {
  await db
    .prepare(
      `CREATE TABLE IF NOT EXISTS blueprint_leads (
        id TEXT PRIMARY KEY,
        reference_code TEXT NOT NULL UNIQUE,
        business_name TEXT NOT NULL,
        contact_name TEXT NOT NULL,
        whatsapp TEXT NOT NULL,
        email TEXT NOT NULL,
        industry_preset TEXT NOT NULL DEFAULT 'custom',
        modules_json TEXT NOT NULL,
        estimate_zar INTEGER NOT NULL,
        kickoff_zar INTEGER NOT NULL DEFAULT 1200,
        timeline_label TEXT NOT NULL,
        notes TEXT NOT NULL DEFAULT '',
        paystack_reference TEXT,
        paystack_status TEXT NOT NULL DEFAULT 'unpaid',
        created_at TEXT NOT NULL DEFAULT (datetime('now'))
      )`,
    )
    .run();
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request payload." }, { status: 400 });
  }

  const businessName = cleanText(body.businessName, 120);
  const contactName = cleanText(body.contactName, 100);
  const whatsapp = cleanText(body.whatsapp, 40);
  const email = cleanText(body.email, 160).toLowerCase();
  const notes = cleanText(body.notes, 500);
  const rawPreset = cleanText(body.industryPreset, 30) as IndustryPresetId;
  const industryPreset: IndustryPresetId = VALID_PRESETS.has(rawPreset) ? rawPreset : "custom";
  const moduleIds = sanitizeModuleIds(body.moduleIds);

  if (businessName.length < 2) {
    return NextResponse.json({ ok: false, error: "Please enter your business or brand name." }, { status: 400 });
  }
  if (contactName.length < 2) {
    return NextResponse.json({ ok: false, error: "Please enter your name." }, { status: 400 });
  }
  if (whatsapp.replace(/\D/g, "").length < 8) {
    return NextResponse.json({ ok: false, error: "Please enter a valid WhatsApp number." }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ ok: false, error: "Please enter a valid email address." }, { status: 400 });
  }
  if (moduleIds.length === 0) {
    return NextResponse.json({ ok: false, error: "Select at least one module for your blueprint." }, { status: 400 });
  }

  const summary = computeConfiguratorSummary(moduleIds);
  const id = crypto.randomUUID();
  let referenceCode = generateRefCode();

  try {
    const db = await getDb();
    await ensureTable(db);

    for (let attempt = 0; attempt < 3; attempt++) {
      try {
        await db
          .prepare(
            `INSERT INTO blueprint_leads (
              id, reference_code, business_name, contact_name, whatsapp, email,
              industry_preset, modules_json, estimate_zar, kickoff_zar, timeline_label, notes
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          )
          .bind(
            id,
            referenceCode,
            businessName,
            contactName,
            whatsapp,
            email,
            industryPreset,
            JSON.stringify(moduleIds),
            summary.totalZar,
            KICKOFF_FEE_ZAR,
            summary.timelineLabel,
            notes,
          )
          .run();
        break;
      } catch (err) {
        if (attempt === 2) throw err;
        referenceCode = generateRefCode();
      }
    }

    return NextResponse.json(
      {
        ok: true,
        id,
        referenceCode,
        businessName,
        contactName,
        whatsapp,
        email,
        industryPreset,
        moduleIds,
        estimateZar: summary.totalZar,
        kickoffZar: summary.kickoffZar,
        timelineLabel: summary.timelineLabel,
        phases: summary.phases,
      },
      { status: 201 },
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Could not save your blueprint just now. Please try again or reach out on WhatsApp." },
      { status: 502 },
    );
  }
}

export async function PATCH(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request payload." }, { status: 400 });
  }

  const blueprintRef = cleanText(body.blueprintReference, 40);
  const paystackRef = cleanText(body.paystackReference, 100);

  if (!/^SL-BP-[A-Z0-9]{4,8}$/.test(blueprintRef)) {
    return NextResponse.json({ ok: false, error: "Invalid blueprint reference." }, { status: 400 });
  }
  if (!/^[A-Za-z0-9._=-]{1,100}$/.test(paystackRef)) {
    return NextResponse.json({ ok: false, error: "Invalid payment reference." }, { status: 400 });
  }

  const secret = process.env.PAYSTACK_SECRET_KEY;
  if (!secret) {
    return NextResponse.json(
      { ok: false, pending: true, error: "Payment received — confirmation will follow by email." },
      { status: 503 },
    );
  }

  try {
    const res = await fetch(`https://api.paystack.co/transaction/verify/${encodeURIComponent(paystackRef)}`, {
      headers: { Authorization: `Bearer ${secret}` },
    });
    const json = (await res.json().catch(() => ({}))) as {
      data?: { status?: string; amount?: number; currency?: string };
    };
    const d = json.data;
    if (!res.ok || d?.status !== "success") {
      return NextResponse.json({ ok: false, error: "Payment not confirmed yet." }, { status: 402 });
    }

    const db = await getDb();
    await ensureTable(db);
    await db
      .prepare(
        `UPDATE blueprint_leads
         SET paystack_reference = ?, paystack_status = 'paid'
         WHERE reference_code = ?`,
      )
      .bind(paystackRef, blueprintRef)
      .run();

    return NextResponse.json({ ok: true, status: "paid", amount: d.amount, currency: d.currency });
  } catch {
    return NextResponse.json(
      { ok: false, pending: true, error: "Could not verify payment right now." },
      { status: 502 },
    );
  }
}
