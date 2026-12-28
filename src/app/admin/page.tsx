import type { Metadata } from "next";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { getDb } from "@/lib/db";
import { getCustomerFromSession, isAdmin, isAdminHost, SESSION_COOKIE } from "@/lib/auth";
import { loadAdminConsoleData } from "@/lib/admin-data";
import { AdminConsole } from "@/components/admin/AdminConsole";

export const metadata: Metadata = {
  title: "Admin Console — Sabela Logic Portal Engine",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const [cookieStore, headerStore] = await Promise.all([cookies(), headers()]);
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  const db = await getDb();
  const customer = await getCustomerFromSession(db, token);
  const onAdminHost = isAdminHost(headerStore.get("host"));

  if (!customer) redirect(onAdminHost ? "/" : "/login");
  if (!isAdmin(customer)) redirect(onAdminHost ? "/" : "/portal");

  const data = await loadAdminConsoleData(db);

  return (
    <AdminConsole
      adminName={customer.name ?? "Lunga"}
      initialCustomers={data.customers}
      initialProjects={data.projects}
      initialWorkstreams={data.workstreams}
      initialBlueprintLeads={data.blueprintLeads}
    />
  );
}
