import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { getDb } from "@/lib/db";
import { getCustomerFromSession, isAdmin, SESSION_COOKIE } from "@/lib/auth";
import { hashPassword } from "@/lib/password";
import { isValidEmail } from "@/lib/validation";

interface CreateClientBody {
  name?: string;
  email?: string;
  phone?: string;
  password?: string;
  projectName?: string;
  projectRef?: string;
  clientMeta?: string;
  previewUrl?: string;
  currentStage?: number;
  skipAcceptance?: boolean;
}

export async function POST(request: Request) {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  const body = (await request.json().catch(() => ({}))) as CreateClientBody;

  try {
    const db = await getDb();
    const admin = await getCustomerFromSession(db, token);
    if (!admin) return NextResponse.json({ error: "Not signed in." }, { status: 401 });
    if (!isAdmin(admin)) return NextResponse.json({ error: "Forbidden." }, { status: 403 });

    const name = body.name?.trim() ?? "";
    const email = body.email?.trim().toLowerCase() ?? "";
    const phone = body.phone?.trim() ?? "";
    const password = body.password ?? "";
    const projectName = body.projectName?.trim() || `${name} Build`;

    if (!name || !isValidEmail(email) || password.length < 6) {
      return NextResponse.json(
        { error: "Provide client name, valid email, and a password of at least 6 characters." },
        { status: 400 },
      );
    }

    const existing = await db.prepare("SELECT id FROM customers WHERE LOWER(email) = ?").bind(email).first();
    if (existing) {
      return NextResponse.json({ error: "A client with this email already exists." }, { status: 409 });
    }

    const customerId = `cust-${crypto.randomUUID().slice(0, 12)}`;
    const projectId = `proj-${crypto.randomUUID().slice(0, 12)}`;
    const passwordHash = await hashPassword(password);
    const now = new Date().toISOString();
    const accepted = body.skipAcceptance === false ? 0 : 1;

    await db
      .prepare(
        "INSERT INTO customers (id, email, password_hash, name, role, phone, onboarding_accepted, onboarding_accepted_at, created_at) VALUES (?, ?, ?, ?, 'client', ?, ?, ?, ?)",
      )
      .bind(customerId, email, passwordHash, name, phone, accepted, accepted ? now : null, now)
      .run();

    const stage = Math.max(1, Math.min(5, Number(body.currentStage) || 2));
    await db
      .prepare(
        "INSERT INTO projects (id, customer_id, name, project_ref, client_meta, preview_url, current_stage, overall_percent, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, 0, ?, ?)",
      )
      .bind(
        projectId,
        customerId,
        projectName,
        body.projectRef?.trim() || `SL-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 899)}`,
        body.clientMeta?.trim() || "",
        body.previewUrl?.trim() || "",
        stage,
        now,
        now,
      )
      .run();

    return NextResponse.json({ ok: true, customerId, projectId }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Could not create client account." }, { status: 502 });
  }
}
