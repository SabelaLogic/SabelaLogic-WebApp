import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { getDb } from "@/lib/db";
import { getCustomerFromSession, isAdmin, SESSION_COOKIE } from "@/lib/auth";
import { recomputeProjectProgress } from "@/lib/portal-data";

interface CreateWorkstreamBody {
  project_id?: string;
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

export async function POST(request: Request) {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  const body = (await request.json().catch(() => ({}))) as CreateWorkstreamBody;

  try {
    const db = await getDb();
    const admin = await getCustomerFromSession(db, token);
    if (!admin) return NextResponse.json({ error: "Not signed in." }, { status: 401 });
    if (!isAdmin(admin)) return NextResponse.json({ error: "Forbidden." }, { status: 403 });

    const projectId = body.project_id?.trim() ?? "";
    const name = body.name?.trim() ?? "";
    if (!projectId || !name) {
      return NextResponse.json({ error: "Project and deliverable name are required." }, { status: 400 });
    }

    const maxOrder = await db
      .prepare("SELECT COALESCE(MAX(sort_order), 0) as m FROM workstreams WHERE project_id = ?")
      .bind(projectId)
      .first<{ m: number }>();

    const id = `ws-${crypto.randomUUID().slice(0, 12)}`;
    const pct = Math.max(0, Math.min(100, Math.round(Number(body.percent_complete) || 0)));
    const status = body.status?.trim() || (pct >= 100 ? "Completed" : "Pending");
    const invoiceStatus = body.invoice_status?.trim() || "Pending";
    const order = body.sort_order !== undefined ? Number(body.sort_order) : (maxOrder?.m ?? 0) + 1;
    const now = new Date().toISOString();

    await db
      .prepare(
        "INSERT INTO workstreams (id, project_id, name, status, percent_complete, invoice_status, phase, stage_date, summary, deliverable_url, sort_order, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
      )
      .bind(
        id,
        projectId,
        name,
        status,
        pct,
        invoiceStatus,
        body.phase?.trim() || "",
        body.stage_date?.trim() || "",
        body.summary?.trim() || "",
        body.deliverable_url?.trim() || "",
        order,
        now,
      )
      .run();

    const overall = await recomputeProjectProgress(db, projectId);
    return NextResponse.json({ ok: true, id, overall_percent: overall }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Could not add deliverable." }, { status: 502 });
  }
}
