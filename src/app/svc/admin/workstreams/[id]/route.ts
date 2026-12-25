import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { getDb } from "@/lib/db";
import { getCustomerFromSession, isAdmin, SESSION_COOKIE } from "@/lib/auth";
import { recomputeProjectProgress, type PortalWorkstream } from "@/lib/portal-data";

interface UpdateWorkstreamBody {
  name?: string;
  status?: string;
  percent_complete?: number;
  invoice_status?: string;
  phase?: string;
  stage_date?: string;
  summary?: string;
  deliverable_url?: string;
  sort_order?: number;
}

export async function PATCH(request: Request, context: { params: Promise<{ id: string }> }) {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  const { id } = await context.params;
  const body = (await request.json().catch(() => ({}))) as UpdateWorkstreamBody;

  try {
    const db = await getDb();
    const admin = await getCustomerFromSession(db, token);
    if (!admin) return NextResponse.json({ error: "Not signed in." }, { status: 401 });
    if (!isAdmin(admin)) return NextResponse.json({ error: "Forbidden." }, { status: 403 });

    const existing = await db.prepare("SELECT * FROM workstreams WHERE id = ?").bind(id).first<PortalWorkstream>();
    if (!existing) return NextResponse.json({ error: "Deliverable not found." }, { status: 404 });

    const name = body.name !== undefined ? body.name.trim() || existing.name : existing.name;
    const status = body.status !== undefined ? body.status.trim() || existing.status : existing.status;
    const pct =
      body.percent_complete !== undefined
        ? Math.max(0, Math.min(100, Math.round(Number(body.percent_complete) || 0)))
        : existing.percent_complete;
    const invoiceStatus =
      body.invoice_status !== undefined ? body.invoice_status.trim() || existing.invoice_status : existing.invoice_status;
    const phase = body.phase !== undefined ? body.phase.trim() : existing.phase ?? "";
    const stageDate = body.stage_date !== undefined ? body.stage_date.trim() : existing.stage_date ?? "";
    const summary = body.summary !== undefined ? body.summary.trim() : existing.summary ?? "";
    const deliverableUrl =
      body.deliverable_url !== undefined ? body.deliverable_url.trim() : existing.deliverable_url ?? "";
    const sortOrder = body.sort_order !== undefined ? Number(body.sort_order) || 0 : existing.sort_order ?? 0;
    const now = new Date().toISOString();

    await db
      .prepare(
        "UPDATE workstreams SET name = ?, status = ?, percent_complete = ?, invoice_status = ?, phase = ?, stage_date = ?, summary = ?, deliverable_url = ?, sort_order = ?, updated_at = ? WHERE id = ?",
      )
      .bind(name, status, pct, invoiceStatus, phase, stageDate, summary, deliverableUrl, sortOrder, now, id)
      .run();

    const overall = await recomputeProjectProgress(db, existing.project_id);
    return NextResponse.json({ ok: true, overall_percent: overall, updated_at: now });
  } catch {
    return NextResponse.json({ error: "Could not save deliverable changes." }, { status: 502 });
  }
}

export async function DELETE(_request: Request, context: { params: Promise<{ id: string }> }) {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  const { id } = await context.params;

  try {
    const db = await getDb();
    const admin = await getCustomerFromSession(db, token);
    if (!admin) return NextResponse.json({ error: "Not signed in." }, { status: 401 });
    if (!isAdmin(admin)) return NextResponse.json({ error: "Forbidden." }, { status: 403 });

    const existing = await db
      .prepare("SELECT id, project_id FROM workstreams WHERE id = ?")
      .bind(id)
      .first<{ id: string; project_id: string }>();
    if (!existing) return NextResponse.json({ error: "Deliverable not found." }, { status: 404 });

    await db.prepare("DELETE FROM workstreams WHERE id = ?").bind(id).run();
    const overall = await recomputeProjectProgress(db, existing.project_id);
    return NextResponse.json({ ok: true, overall_percent: overall });
  } catch {
    return NextResponse.json({ error: "Could not delete deliverable." }, { status: 502 });
  }
}
