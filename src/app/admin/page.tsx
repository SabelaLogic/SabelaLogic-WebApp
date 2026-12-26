import type { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getDb } from "@/lib/db";
import { getCustomerFromSession, isAdmin, SESSION_COOKIE } from "@/lib/auth";
import type { PortalProject, PortalWorkstream } from "@/lib/portal-data";
import { AdminConsole, type AdminBlueprintLead, type AdminCustomer } from "@/components/admin/AdminConsole";

export const metadata: Metadata = {
  title: "Admin Console — Sabela Logic Portal Engine",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  const db = await getDb();
  const customer = await getCustomerFromSession(db, token);

  if (!customer) redirect("/login");
  if (!isAdmin(customer)) redirect("/portal");

  const [customersRes, projectsRes, workstreamsRes, blueprintLeadsRes] = await Promise.all([
    db
      .prepare(
        "SELECT id, email, name, role, phone, onboarding_accepted, onboarding_accepted_at, created_at FROM customers ORDER BY created_at DESC",
      )
      .all<AdminCustomer>(),
    db.prepare("SELECT * FROM projects ORDER BY created_at DESC").all<PortalProject>(),
    db
      .prepare(
        "SELECT id, project_id, name, status, percent_complete, invoice_status, phase, stage_date, summary, deliverable_url, sort_order, review_requested_at, updated_at FROM workstreams ORDER BY sort_order ASC, rowid ASC",
      )
      .all<PortalWorkstream>(),
    db
      .prepare(
        "SELECT id, reference_code, business_name, contact_name, whatsapp, email, industry_preset, modules_json, estimate_zar, kickoff_zar, timeline_label, notes, paystack_reference, paystack_status, created_at FROM blueprint_leads ORDER BY created_at DESC LIMIT 20",
      )
      .all<AdminBlueprintLead>()
      .catch(() => ({ results: [] as AdminBlueprintLead[] })),
  ]);

  return (
    <AdminConsole
      adminName={customer.name ?? "Lunga"}
      initialCustomers={customersRes.results ?? []}
      initialProjects={projectsRes.results ?? []}
      initialWorkstreams={workstreamsRes.results ?? []}
      initialBlueprintLeads={blueprintLeadsRes.results ?? []}
    />
  );
}
