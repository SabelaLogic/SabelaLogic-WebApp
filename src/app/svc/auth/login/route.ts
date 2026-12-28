import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { createSession, findCustomerByIdentifier, isAdmin, isAdminHost, SESSION_COOKIE } from "@/lib/auth";
import { DUMMY_HASH, verifyPassword } from "@/lib/password";
import { MAX_LENGTHS, withinMax } from "@/lib/validation";

interface LoginBody {
  identifier?: string;
  email?: string;
  password?: string;
}

export async function POST(request: Request) {
  const body = (await request.json().catch(() => ({}))) as LoginBody;
  const identifier = (body.identifier ?? body.email ?? "").trim();
  const password = body.password ?? "";

  if (!identifier || !withinMax(identifier, MAX_LENGTHS.email) || !password) {
    return NextResponse.json({ error: "Enter your email or phone number and password." }, { status: 400 });
  }

  try {
    const db = await getDb();
    const customer = await findCustomerByIdentifier(db, identifier);

    // Run a verify even on a miss so a wrong identifier and a wrong password take the same time.
    const validPassword = await verifyPassword(password, customer?.password_hash ?? DUMMY_HASH);
    if (!customer || !validPassword) {
      return NextResponse.json({ error: "Invalid email/phone or password." }, { status: 401 });
    }

    const admin = isAdmin(customer);
    const onAdminHost = isAdminHost(request.headers.get("host"));

    // The private admin subdomain only accepts the admin account. A client
    // with correct credentials gets the same generic error as a wrong
    // password, and no session is created for them.
    if (onAdminHost && !admin) {
      return NextResponse.json({ error: "Invalid email/phone or password." }, { status: 401 });
    }

    const { token, expiresAt } = await createSession(db, customer.id);
    const accepted = Boolean(customer.onboarding_accepted);
    const redirectTo = admin ? (onAdminHost ? "/" : "/admin") : accepted ? "/portal" : "/acceptance";

    const response = NextResponse.json({
      ok: true,
      accepted,
      role: customer.role ?? "client",
      redirectTo,
    });
    response.cookies.set(SESSION_COOKIE, token, {
      httpOnly: true,
      secure: true,
      sameSite: "lax",
      path: "/",
      expires: new Date(expiresAt),
    });
    return response;
  } catch {
    return NextResponse.json({ error: "The portal could not be reached just now." }, { status: 502 });
  }
}
