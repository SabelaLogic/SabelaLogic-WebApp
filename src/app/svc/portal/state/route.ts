import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { getDb } from "@/lib/db";
import { getCustomerFromSession, isAdmin, SESSION_COOKIE } from "@/lib/auth";
import { getPortalStateForCustomer } from "@/lib/portal-data";

export async function GET(request: Request) {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;

  try {
    const db = await getDb();
    const customer = await getCustomerFromSession(db, token);
    if (!customer) {
      return NextResponse.json({ error: "Not signed in." }, { status: 401 });
    }

    const url = new URL(request.url);
    const previewProjectId = isAdmin(customer) ? url.searchParams.get("projectId") ?? undefined : undefined;
    const state = await getPortalStateForCustomer(db, customer, previewProjectId);

    return NextResponse.json(state, {
      headers: { "Cache-Control": "no-store, max-age=0" },
    });
  } catch {
    return NextResponse.json({ error: "Unable to load live portal state." }, { status: 502 });
  }
}
