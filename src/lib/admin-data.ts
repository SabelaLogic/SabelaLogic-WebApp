import type { PortalProject, PortalWorkstream } from "@/lib/portal-data";
import type { AdminBlueprintLead, AdminCustomer } from "@/components/admin/AdminConsole";

/** Loads everything the admin console shows. Caller must already be a verified admin. */
export async function loadAdminConsoleData(db: D1Database) {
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
  return {
    customers: customersRes.results ?? [],
    projects: projectsRes.results ?? [],
    workstreams: workstreamsRes.results ?? [],
    blueprintLeads: blueprintLeadsRes.results ?? [],
  };
}
