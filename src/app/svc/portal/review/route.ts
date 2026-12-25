import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { getDb } from "@/lib/db";
import { getCustomerFromSession, isAdmin, SESSION_COOKIE } from "@/lib/auth";

interface ReviewBody {
  workstreamId?: string;
  interested?: boolean;
}

export async function POST(request: Request) {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  const body = (await request.json().catch(() => ({}))) as ReviewBody;
  const workstreamId = body.workstreamId?.trim() ?? "";

  if (!workstreamId) {
    return NextResponse.json({ error: "Missing deliverable ID." }, { status: 400 });
  }

  try {
    const db = await getDb();
    const customer = await getCustomerFromSession(db, token);
    if (!customer) {
      return NextResponse.json({ error: "Not signed in." }, { status: 401 });
    }

    const ws = await db
      .prepare(
        "SELECT w.id, p.customer_id FROM workstreams w JOIN projects p ON p.id = w.project_id WHERE w.id = ?",
      )
      .bind(workstreamId)
      .first<{ id: string; customer_id: string }>();

    if (!ws || (ws.customer_id !== customer.id && !isAdmin(customer))) {
      return NextResponse.json({ error: "Deliverable not found." }, { status: 404 });
    }

    const now = body.interested === false ? null : new Date().toISOString();
    await db
      .prepare("UPDATE workstreams SET review_requested_at = ?, updated_at = ? WHERE id = ?")
      .bind(now, new Date().toISOString(), ws.id)
      .run();

    return NextResponse.json({ ok: true, review_requested_at: now });
  } catch {
    return NextResponse.json({ error: "Could not save your review preference." }, { status: 502 });
  }
}
