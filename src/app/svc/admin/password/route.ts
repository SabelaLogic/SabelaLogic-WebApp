import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { getDb } from "@/lib/db";
import { getCustomerFromSession, isAdmin, SESSION_COOKIE } from "@/lib/auth";
import { hashPassword, verifyPassword } from "@/lib/password";

const MIN_LENGTH = 10;
const MAX_LENGTH = 200;

interface PasswordBody {
  currentPassword?: string;
  newPassword?: string;
}

export async function POST(request: Request) {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  const body = (await request.json().catch(() => ({}))) as PasswordBody;
  const currentPassword = typeof body.currentPassword === "string" ? body.currentPassword : "";
  const newPassword = typeof body.newPassword === "string" ? body.newPassword : "";

  try {
    const db = await getDb();
    const admin = await getCustomerFromSession(db, token);
    if (!admin) return NextResponse.json({ error: "Not signed in." }, { status: 401 });
    if (!isAdmin(admin)) return NextResponse.json({ error: "Forbidden." }, { status: 403 });

    if (!currentPassword || !newPassword) {
      return NextResponse.json({ error: "Enter your current password and a new password." }, { status: 400 });
    }
    if (newPassword.length < MIN_LENGTH) {
      return NextResponse.json({ error: "Your new password must be at least 10 characters." }, { status: 400 });
    }
    if (newPassword.length > MAX_LENGTH) {
      return NextResponse.json({ error: "Your new password must be 200 characters or fewer." }, { status: 400 });
    }

    const currentOk = await verifyPassword(currentPassword, admin.password_hash);
    if (!currentOk) {
      return NextResponse.json({ error: "Your current password is incorrect." }, { status: 401 });
    }
    if (newPassword === currentPassword) {
      return NextResponse.json({ error: "Choose a new password that is different from your current one." }, { status: 400 });
    }

    const nextHash = await hashPassword(newPassword);
    await db
      .prepare("UPDATE customers SET password_hash = ? WHERE id = ? AND role = 'admin'")
      .bind(nextHash, admin.id)
      .run();

    // Sign out every other session for this admin account; the current one stays signed in.
    if (token) {
      await db.prepare("DELETE FROM sessions WHERE customer_id = ? AND token != ?").bind(admin.id, token).run();
    }

    return NextResponse.json({ ok: true }, { headers: { "Cache-Control": "no-store, max-age=0" } });
  } catch {
    return NextResponse.json({ error: "Could not update your password right now." }, { status: 502 });
  }
}
