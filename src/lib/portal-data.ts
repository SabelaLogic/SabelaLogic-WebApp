import type { Customer } from "./auth";

export type WorkstreamStatusValue =
  | "Completed"
  | "In Progress"
  | "Pending"
  | "Proposed — Awaiting Review";

export type InvoiceStatusValue = "Paid" | "Pending" | "Awaiting Review" | "Unbilled";

export interface PortalWorkstream {
  id: string;
  project_id: string;
  name: string;
  status: string;
  percent_complete: number;
  invoice_status: string;
  phase: string;
  stage_date: string;
  summary: string;
  deliverable_url: string;
  sort_order: number;
  review_requested_at: string | null;
  updated_at: string | null;
}

export interface PortalProject {
  id: string;
  customer_id: string;
  name: string;
  project_ref: string;
  client_meta: string;
  preview_url: string;
  current_stage: number;
  overall_percent: number;
  created_at: string;
  updated_at: string | null;
}

export interface PortalStats {
  total: number;
  paidCount: number;
  completedCount: number;
  pendingPaidCount: number;
  proposalsCount: number;
  reviewRequestedCount: number;
  paidProgressPercent: number;
}

export interface PortalState {
  customer: {
    id: string;
    name: string;
    email: string;
    phone: string;
    role: string;
  };
  project: PortalProject | null;
  workstreams: PortalWorkstream[];
  stats: PortalStats;
  syncedAt: string;
}

export function isProposalItem(w: Pick<PortalWorkstream, "status" | "invoice_status"> & { id?: string }): boolean {
  // Free bundled items are part of the build, not proposals awaiting review.
  if (w.id === "ws-ixo-06-assistant") return false;
  const st = (w.status || "").toLowerCase();
  const inv = (w.invoice_status || "").toLowerCase();
  return st.includes("proposed") || st.includes("awaiting review") || inv === "awaiting review";
}

export function computePortalStats(workstreams: PortalWorkstream[], fallbackPercent = 0): PortalStats {
  const proposals = workstreams.filter((w) => isProposalItem(w));
  const paidOrActive = workstreams.filter((w) => !isProposalItem(w));
  // Free bundled items are shown in the tracker but don't move the paid-build percentage.
  const progressItems = paidOrActive.filter((w) => w.id !== "ws-ixo-06-assistant");
  const completedCount = paidOrActive.filter(
    (w) => (w.status || "").toLowerCase().includes("complete") || Number(w.percent_complete) >= 100,
  ).length;
  const pendingPaidCount = Math.max(0, paidOrActive.length - completedCount);
  const reviewRequestedCount = workstreams.filter((w) => Boolean(w.review_requested_at)).length;

  const paidProgressPercent =
    progressItems.length > 0
      ? Math.round(progressItems.reduce((sum, w) => sum + Math.max(0, Math.min(100, Number(w.percent_complete) || 0)), 0) / progressItems.length)
      : Math.max(0, Math.min(100, Number(fallbackPercent) || 0));

  return {
    total: workstreams.length,
    paidCount: paidOrActive.length,
    completedCount,
    pendingPaidCount,
    proposalsCount: proposals.length,
    reviewRequestedCount,
    paidProgressPercent,
  };
}

export async function recomputeProjectProgress(db: D1Database, projectId: string): Promise<number> {
  const rows = await db
    .prepare("SELECT status, invoice_status, percent_complete FROM workstreams WHERE project_id = ?")
    .bind(projectId)
    .all<{ status: string; invoice_status: string; percent_complete: number }>();

  const list = (rows.results ?? []) as PortalWorkstream[];
  const stats = computePortalStats(list, 0);
  const now = new Date().toISOString();

  await db
    .prepare("UPDATE projects SET overall_percent = ?, updated_at = ? WHERE id = ?")
    .bind(stats.paidProgressPercent, now, projectId)
    .run();

  return stats.paidProgressPercent;
}

export async function getPortalStateForCustomer(
  db: D1Database,
  customer: Customer,
  overrideProjectId?: string,
): Promise<PortalState> {
  const project = overrideProjectId
    ? await db.prepare("SELECT * FROM projects WHERE id = ?").bind(overrideProjectId).first<PortalProject>()
    : await db
        .prepare("SELECT * FROM projects WHERE customer_id = ? ORDER BY created_at DESC LIMIT 1")
        .bind(customer.id)
        .first<PortalProject>();

  let workstreams: PortalWorkstream[] = [];
  if (project) {
    const res = await db
      .prepare(
        "SELECT id, project_id, name, status, percent_complete, invoice_status, phase, stage_date, summary, deliverable_url, sort_order, review_requested_at, updated_at FROM workstreams WHERE project_id = ? ORDER BY sort_order ASC, rowid ASC",
      )
      .bind(project.id)
      .all<PortalWorkstream>();
    workstreams = (res.results ?? []).map((w) => ({
      ...w,
      name: w.name ?? "Deliverable",
      status: w.status ?? "Pending",
      percent_complete: Math.max(0, Math.min(100, Number(w.percent_complete) || 0)),
      invoice_status: w.invoice_status || "Pending",
      phase: w.phase || "",
      stage_date: w.stage_date || "",
      summary: w.summary || "",
      deliverable_url: w.deliverable_url || "",
      sort_order: Number(w.sort_order) || 0,
      review_requested_at: w.review_requested_at ?? null,
      updated_at: w.updated_at ?? null,
    }));
  }

  const stats = computePortalStats(workstreams, project?.overall_percent ?? 0);

  return {
    customer: {
      id: customer.id,
      name: customer.name ?? "Client",
      email: customer.email,
      phone: customer.phone ?? "",
      role: customer.role ?? "client",
    },
    project: project
      ? {
          ...project,
          project_ref: project.project_ref || "SL-BUILD",
          client_meta: project.client_meta || "",
          preview_url: project.preview_url || "",
          current_stage: Math.max(1, Math.min(5, Number(project.current_stage) || 1)),
          overall_percent: stats.paidProgressPercent,
        }
      : null,
    workstreams,
    stats,
    syncedAt: new Date().toISOString(),
  };
}
