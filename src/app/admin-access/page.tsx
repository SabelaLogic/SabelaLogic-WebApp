import type { Metadata } from "next";
import { cookies } from "next/headers";
import { getDb } from "@/lib/db";
import { getCustomerFromSession, isAdmin, SESSION_COOKIE } from "@/lib/auth";
import { loadAdminConsoleData } from "@/lib/admin-data";
import { AdminConsole } from "@/components/admin/AdminConsole";
import { AdminSignIn } from "@/components/admin/AdminSignIn";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  const db = await getDb();
  const customer = await getCustomerFromSession(db, token);
  return {
    title: customer && isAdmin(customer) ? "Admin Console — Sabela Logic Portal Engine" : "Admin Sign In — Sabela Logic",
    robots: { index: false, follow: false, nocache: true },
  };
}

// Served at the root of admin.sabelalogic.co.za (the Worker rewrites / here).
export default async function AdminAccessPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  const db = await getDb();
  const customer = await getCustomerFromSession(db, token);

  if (customer && isAdmin(customer)) {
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

  return <AdminSignIn />;
}
