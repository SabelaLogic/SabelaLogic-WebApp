import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { createSession, isAdmin, resolveMagicToken, SESSION_COOKIE } from "@/lib/auth";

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

    const { token, expiresAt } = await createSession(db, customer.id);
    const target = isAdmin(customer)
      ? "/admin"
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
