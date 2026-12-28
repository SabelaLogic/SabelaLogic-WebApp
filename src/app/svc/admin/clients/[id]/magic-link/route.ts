import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { getDb } from "@/lib/db";
import { createMagicToken, getCustomerFromSession, isAdmin, SESSION_COOKIE } from "@/lib/auth";

export async function POST(request: Request, context: { params: Promise<{ id: string }> }) {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  const { id } = await context.params;

  try {
    const db = await getDb();
    const admin = await getCustomerFromSession(db, token);
    if (!admin) return NextResponse.json({ error: "Not signed in." }, { status: 401 });
    if (!isAdmin(admin)) return NextResponse.json({ error: "Forbidden." }, { status: 403 });

    const target = await db.prepare("SELECT id FROM customers WHERE id = ?").bind(id).first<{ id: string }>();
    if (!target) return NextResponse.json({ error: "Client not found." }, { status: 404 });

    const { rawToken, expiresAt } = await createMagicToken(db, target.id);
    // Always hand clients a link on the public site, even when the link is
    // generated from the admin subdomain.
    const origin = "https://sabelalogic.co.za";
    const magicUrl = `${origin}/svc/auth/magic?token=${encodeURIComponent(rawToken)}`;

    return NextResponse.json(
      { ok: true, url: magicUrl, expiresAt },
      { headers: { "Cache-Control": "no-store, max-age=0" } },
    );
  } catch {
    return NextResponse.json({ error: "Could not generate access link." }, { status: 502 });
  }
}
