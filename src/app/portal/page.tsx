import type { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getDb } from "@/lib/db";
import { getCustomerFromSession, isAdmin, SESSION_COOKIE } from "@/lib/auth";
import { getPortalStateForCustomer } from "@/lib/portal-data";
import { ClientPortal } from "@/components/portal/ClientPortal";

export const metadata: Metadata = {
  title: "Live Build Tracker — Sabela Logic Client Portal",
  robots: { index: false, follow: false },
};

export default async function PortalPage({
  searchParams,
}: {
  searchParams: Promise<{ projectId?: string }>;
}) {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  const db = await getDb();
  const customer = await getCustomerFromSession(db, token);

  if (!customer) redirect("/login");
  if (!isAdmin(customer) && !customer.onboarding_accepted) redirect("/acceptance");

  const sp = await searchParams;
  const previewProjectId = isAdmin(customer) ? sp.projectId : undefined;
  const initialState = await getPortalStateForCustomer(db, customer, previewProjectId);

  return <ClientPortal initialState={initialState} previewProjectId={previewProjectId} />;
}
