import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { getDb } from "@/lib/db";
import { getCustomerFromSession, isAdmin, SESSION_COOKIE } from "@/lib/auth";
import type { PortalProject } from "@/lib/portal-data";

interface UpdateProjectBody {
  name?: string;
  project_ref?: string;
  client_meta?: string;
  preview_url?: string;
  current_stage?: number;
  overall_percent?: number;
}

export async function PATCH(request: Request, context: { params: Promise<{ id: string }> }) {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  const { id } = await context.params;
  const body = (await request.json().catch(() => ({}))) as UpdateProjectBody;

  try {
    const db = await getDb();
    const admin = await getCustomerFromSession(db, token);
    if (!admin) return NextResponse.json({ error: "Not signed in." }, { status: 401 });
    if (!isAdmin(admin)) return NextResponse.json({ error: "Forbidden." }, { status: 403 });

    const existing = await db.prepare("SELECT * FROM projects WHERE id = ?").bind(id).first<PortalProject>();
    if (!existing) return NextResponse.json({ error: "Project not found." }, { status: 404 });

    const name = body.name !== undefined ? body.name.trim() || existing.name : existing.name;
    const project_ref = body.project_ref !== undefined ? body.project_ref.trim() : existing.project_ref ?? "";
    const client_meta = body.client_meta !== undefined ? body.client_meta.trim() : existing.client_meta ?? "";
    const preview_url = body.preview_url !== undefined ? body.preview_url.trim() : existing.preview_url ?? "";
    const current_stage =
      body.current_stage !== undefined
        ? Math.max(1, Math.min(5, Number(body.current_stage) || 1))
        : existing.current_stage;
    const overall_percent =
      body.overall_percent !== undefined
        ? Math.max(0, Math.min(100, Math.round(Number(body.overall_percent) || 0)))
        : existing.overall_percent;
    const now = new Date().toISOString();

    await db
      .prepare(
        "UPDATE projects SET name = ?, project_ref = ?, client_meta = ?, preview_url = ?, current_stage = ?, overall_percent = ?, updated_at = ? WHERE id = ?",
      )
      .bind(name, project_ref, client_meta, preview_url, current_stage, overall_percent, now, id)
      .run();

    return NextResponse.json({ ok: true, updated_at: now });
  } catch {
    return NextResponse.json({ error: "Could not update project." }, { status: 502 });
  }
}
