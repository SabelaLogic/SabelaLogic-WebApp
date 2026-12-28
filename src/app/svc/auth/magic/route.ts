import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { createSession, isAdmin, isAdminHost, resolveMagicToken, SESSION_COOKIE } from "@/lib/auth";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const rawToken = url.searchParams.get("token")?.trim() ?? "";

  if (!rawToken) {
    return NextResponse.redirect(new URL("/login?error=link-invalid", url.origin));
  }

  try {
    const db = await getDb();
    const customer = await resolveMagicToken(db, rawToken);
    if (!customer) {
      return NextResponse.redirect(new URL("/login?error=link-expired", url.origin));
    }

    // Client access links never sign anyone in on the private admin subdomain.
    if (isAdminHost(request.headers.get("host")) && !isAdmin(customer)) {
      return NextResponse.redirect(new URL("/", url.origin));
    }

    const { token, expiresAt } = await createSession(db, customer.id);
    const target = isAdmin(customer)
      ? isAdminHost(request.headers.get("host"))
        ? "/"
        : "/admin"
      : customer.onboarding_accepted
        ? "/portal"
        : "/acceptance";

    const response = NextResponse.redirect(new URL(target, url.origin));
    response.cookies.set(SESSION_COOKIE, token, {
      httpOnly: true,
      secure: true,
      sameSite: "lax",
      path: "/",
      expires: new Date(expiresAt),
    });
    return response;
  } catch {
    return NextResponse.redirect(new URL("/login?error=link-error", url.origin));
  }
}
