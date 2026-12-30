import { IXO_CUSTOMER_ID } from "./knowledge";

// Per-applicant status for Ixololwethu's customers.
//
// The table is created ahead of the Document Online Loan Submission feature.
// Once that feature stores uploaded documents, it writes rows here and both the
// status card and the assistant pick them up without further changes.
//
// Until then there are no rows, and the card shows that document tracking
// starts when online document submission is available.

export type DocumentState = "received" | "outstanding" | "needs_replacement";

export interface ApplicantDocument {
  name: string;
  state: DocumentState;
}

export interface ApplicantStatus {
  reference: string;
  label: string;
  loanCategory: string;
  stage: string;
  documents: ApplicantDocument[];
  updatedAt: string | null;
}

export interface StatusSummary {
  trackingLive: boolean;
  applicants: ApplicantStatus[];
}

const CREATE_TABLE = `CREATE TABLE IF NOT EXISTS ixo_applicant_status (
  id TEXT PRIMARY KEY,
  portal_customer_id TEXT NOT NULL,
  applicant_ref TEXT NOT NULL,
  applicant_label TEXT NOT NULL DEFAULT '',
  loan_category TEXT NOT NULL DEFAULT '',
  application_stage TEXT NOT NULL DEFAULT 'Enquiry received',
  documents_json TEXT NOT NULL DEFAULT '[]',
  updated_at TEXT
)`;

let ensured = false;

export async function ensureStatusTable(db: D1Database): Promise<void> {
  if (ensured) return;
  await db.prepare(CREATE_TABLE).run();
  await db
    .prepare("CREATE INDEX IF NOT EXISTS idx_ixo_applicant_status_customer ON ixo_applicant_status(portal_customer_id)")
    .run();
  ensured = true;
}

function parseDocuments(json: string): ApplicantDocument[] {
  try {
    const parsed = JSON.parse(json) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((d): d is { name?: unknown; state?: unknown } => Boolean(d) && typeof d === "object")
      .map((d) => {
        const state = String(d.state ?? "outstanding");
        return {
          name: String(d.name ?? "Document").slice(0, 80),
          state: (state === "received" || state === "needs_replacement" ? state : "outstanding") as DocumentState,
        };
      })
      .slice(0, 12);
  } catch {
    return [];
  }
}

export async function getApplicantStatus(db: D1Database, portalCustomerId: string): Promise<StatusSummary> {
  // Only Ixololwethu's own workspace can read these rows.
  if (portalCustomerId !== IXO_CUSTOMER_ID) return { trackingLive: false, applicants: [] };
  try {
    await ensureStatusTable(db);
    const res = await db
      .prepare(
        "SELECT applicant_ref, applicant_label, loan_category, application_stage, documents_json, updated_at FROM ixo_applicant_status WHERE portal_customer_id = ? ORDER BY updated_at DESC LIMIT 20",
      )
      .bind(portalCustomerId)
      .all<{
        applicant_ref: string;
        applicant_label: string;
        loan_category: string;
        application_stage: string;
        documents_json: string;
        updated_at: string | null;
      }>();
    const applicants = (res.results ?? []).map((r) => ({
      reference: r.applicant_ref,
      label: r.applicant_label,
      loanCategory: r.loan_category,
      stage: r.application_stage,
      documents: parseDocuments(r.documents_json),
      updatedAt: r.updated_at,
    }));
    return { trackingLive: applicants.length > 0, applicants };
  } catch {
    return { trackingLive: false, applicants: [] };
  }
}

export function statusForPrompt(summary: StatusSummary): string {
  if (!summary.trackingLive) {
    return "No application or document status is linked to this sign-in yet. Do not invent a status. Say that document status will show here once online document submission is available, and that documents are currently sent on WhatsApp 081 487 1681 or by email to ixololwethusolutions@gmail.com.";
  }
  return summary.applicants
    .map((a) => {
      const docs = a.documents
        .map((d) => d.name + ": " + d.state.replace("_", " "))
        .join("; ");
      return (
        "Application " +
        a.reference +
        (a.loanCategory ? " (" + a.loanCategory + ")" : "") +
        " — stage: " +
        a.stage +
        (docs ? ". Documents — " + docs : "")
      );
    })
    .join("\n");
}
