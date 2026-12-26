import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { getDb } from "@/lib/db";
import { getCustomerFromSession, isAdmin, SESSION_COOKIE } from "@/lib/auth";
import type { PortalProject, PortalWorkstream } from "@/lib/portal-data";

export async function GET() {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;

  try {
    const db = await getDb();
    const admin = await getCustomerFromSession(db, token);
    if (!admin) return NextResponse.json({ error: "Not signed in." }, { status: 401 });
    if (!isAdmin(admin)) return NextResponse.json({ error: "Forbidden." }, { status: 403 });

    const [customersRes, projectsRes, workstreamsRes, blueprintLeadsRes] = await Promise.all([
      db
        .prepare(
          "SELECT id, email, name, role, phone, onboarding_accepted, onboarding_accepted_at, created_at FROM customers ORDER BY created_at DESC",
        )
        .all<{
          id: string;
          email: string;
          name: string | null;
          role: string | null;
          phone: string | null;
          onboarding_accepted: number;
          onboarding_accepted_at: string | null;
          created_at: string;
        }>(),
      db.prepare("SELECT * FROM projects ORDER BY created_at DESC").all<PortalProject>(),
      db
        .prepare(
          "SELECT id, project_id, name, status, percent_complete, invoice_status, phase, stage_date, summary, deliverable_url, sort_order, review_requested_at, updated_at FROM workstreams ORDER BY sort_order ASC, rowid ASC",
        )
        .all<PortalWorkstream>(),
      db
        .prepare(
          "SELECT id, reference_code, business_name, contact_name, whatsapp, email, industry_preset, modules_json, estimate_zar, kickoff_zar, timeline_label, notes, paystack_reference, paystack_status, created_at FROM blueprint_leads ORDER BY created_at DESC LIMIT 20",
        )
        .all()
        .catch(() => ({ results: [] })),
    ]);

    return NextResponse.json(
      {
        customers: customersRes.results ?? [],
        projects: projectsRes.results ?? [],
        workstreams: workstreamsRes.results ?? [],
        blueprintLeads: blueprintLeadsRes.results ?? [],
        syncedAt: new Date().toISOString(),
      },
      { headers: { "Cache-Control": "no-store, max-age=0" } },
    );
  } catch {
    return NextResponse.json({ error: "Could not load admin overview." }, { status: 502 });
  }
}
