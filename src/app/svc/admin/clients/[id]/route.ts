import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { getDb } from "@/lib/db";
import { getCustomerFromSession, isAdmin, SESSION_COOKIE } from "@/lib/auth";
import { hashPassword } from "@/lib/password";
import { isValidEmail } from "@/lib/validation";

interface UpdateClientBody {
  name?: string;
  email?: string;
  phone?: string;
  password?: string;
  onboarding_accepted?: boolean;
}

export async function PATCH(request: Request, context: { params: Promise<{ id: string }> }) {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  const { id } = await context.params;
  const body = (await request.json().catch(() => ({}))) as UpdateClientBody;

  try {
    const db = await getDb();
    const admin = await getCustomerFromSession(db, token);
    if (!admin) return NextResponse.json({ error: "Not signed in." }, { status: 401 });
    if (!isAdmin(admin)) return NextResponse.json({ error: "Forbidden." }, { status: 403 });

    const existing = await db.prepare("SELECT * FROM customers WHERE id = ?").bind(id).first<{
      id: string;
      name: string | null;
      email: string;
      phone: string | null;
      onboarding_accepted: number;
    }>();
    if (!existing) return NextResponse.json({ error: "Client not found." }, { status: 404 });

    const nextEmail = body.email !== undefined ? body.email.trim().toLowerCase() : existing.email;
    if (!isValidEmail(nextEmail)) {
      return NextResponse.json({ error: "Invalid email address." }, { status: 400 });
    }

    const nextName = body.name !== undefined ? body.name.trim() : existing.name ?? "";
    const nextPhone = body.phone !== undefined ? body.phone.trim() : existing.phone ?? "";
    const nextAccepted =
      body.onboarding_accepted !== undefined ? (body.onboarding_accepted ? 1 : 0) : existing.onboarding_accepted;

    if (body.password && body.password.trim().length >= 6) {
      const hash = await hashPassword(body.password.trim());
      await db
        .prepare("UPDATE customers SET name = ?, email = ?, phone = ?, password_hash = ?, onboarding_accepted = ? WHERE id = ?")
        .bind(nextName, nextEmail, nextPhone, hash, nextAccepted, id)
        .run();
    } else {
      await db
        .prepare("UPDATE customers SET name = ?, email = ?, phone = ?, onboarding_accepted = ? WHERE id = ?")
        .bind(nextName, nextEmail, nextPhone, nextAccepted, id)
        .run();
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Could not update client." }, { status: 502 });
  }
}
