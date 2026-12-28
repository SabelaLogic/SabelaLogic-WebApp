"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { computePortalStats, type PortalProject, type PortalWorkstream } from "@/lib/portal-data";

export interface AdminBlueprintLead {
  id: string;
  reference_code: string;
  business_name: string;
  contact_name: string;
  whatsapp: string;
  email: string;
  industry_preset: string;
  modules_json: string;
  estimate_zar: number;
  kickoff_zar: number;
  timeline_label: string;
  notes: string;
  paystack_reference: string | null;
  paystack_status: string;
  created_at: string;
}

export interface AdminCustomer {
  id: string;
  email: string;
  name: string | null;
  role: string | null;
  phone: string | null;
  onboarding_accepted: number;
  onboarding_accepted_at: string | null;
  created_at: string;
}

const STATUS_OPTIONS = [
  "Completed",
  "In Progress",
  "Pending",
  "Proposed — Awaiting Review",
] as const;

const INVOICE_OPTIONS = ["Paid", "Pending", "Awaiting Review", "Unbilled"] as const;
const STAGE_LABELS = ["01 Deposit", "02 Onboarding", "03 Build", "04 Go-Live", "05 Retainer"] as const;
const PCT_PRESETS = [0, 25, 50, 75, 100] as const;

export function AdminConsole({
  adminName,
  initialCustomers,
  initialProjects,
  initialWorkstreams,
  initialBlueprintLeads = [],
}: {
  adminName: string;
  initialCustomers: AdminCustomer[];
  initialProjects: PortalProject[];
  initialWorkstreams: PortalWorkstream[];
  initialBlueprintLeads?: AdminBlueprintLead[];
}) {
  const router = useRouter();
  const [customers, setCustomers] = useState<AdminCustomer[]>(initialCustomers);
  const [projects, setProjects] = useState<PortalProject[]>(initialProjects);
  const [workstreams, setWorkstreams] = useState<PortalWorkstream[]>(initialWorkstreams);
  const [blueprintLeads] = useState<AdminBlueprintLead[]>(initialBlueprintLeads);

  const clientList = useMemo(
    () => customers.filter((c) => c.role !== "admin"),
    [customers],
  );

  // Default to Ixololwethu Solutions if present, else first client
  const defaultClientId =
    clientList.find((c) => (c.email || "").toLowerCase().includes("ixololwethu"))?.id ??
    clientList[0]?.id ??
    "";

  const [selectedClientId, setSelectedClientId] = useState<string>(defaultClientId);
  const [toast, setToast] = useState<{ text: string; tone: "ok" | "err" } | null>(null);
  const [copiedMagic, setCopiedMagic] = useState(false);
  const [showNewClient, setShowNewClient] = useState(false);
  const [showEditClient, setShowEditClient] = useState(false);
  const [showAddWs, setShowAddWs] = useState(false);
  const [savingId, setSavingId] = useState<string | null>(null);
  const [showPasswordForm, setShowPasswordForm] = useState(false);
  const [pwCurrent, setPwCurrent] = useState("");
  const [pwNext, setPwNext] = useState("");
  const [pwConfirm, setPwConfirm] = useState("");
  const [pwError, setPwError] = useState("");

  // New Client Form State
  const [ncName, setNcName] = useState("");
  const [ncEmail, setNcEmail] = useState("");
  const [ncPhone, setNcPhone] = useState("");
  const [ncPassword, setNcPassword] = useState("");
  const [ncProjectName, setNcProjectName] = useState("");
  const [ncProjectRef, setNcProjectRef] = useState("");
  const [ncPreviewUrl, setNcPreviewUrl] = useState("");
  const [ncClientMeta, setNcClientMeta] = useState("");

  // Edit Client Form State
  const [ecName, setEcName] = useState("");
  const [ecEmail, setEcEmail] = useState("");
  const [ecPhone, setEcPhone] = useState("");
  const [ecPassword, setEcPassword] = useState("");

  // New Workstream Form State
  const [nwName, setNwName] = useState("");
  const [nwStatus, setNwStatus] = useState<string>("Pending");
  const [nwInvoice, setNwInvoice] = useState<string>("Paid");
  const [nwPct, setNwPct] = useState<number>(0);
  const [nwPhase, setNwPhase] = useState("");
  const [nwDate, setNwDate] = useState("");
  const [nwUrl, setNwUrl] = useState("");
  const [nwSummary, setNwSummary] = useState("");

  const notify = (text: string, tone: "ok" | "err" = "ok") => {
    setToast({ text, tone });
    setTimeout(() => setToast(null), 3400);
  };

  const reloadOverview = async () => {
    const res = await fetch("/svc/admin/overview", { cache: "no-store" });
    if (res.ok) {
      const data = (await res.json()) as {
        customers: AdminCustomer[];
        projects: PortalProject[];
        workstreams: PortalWorkstream[];
      };
      setCustomers(data.customers);
      setProjects(data.projects);
      setWorkstreams(data.workstreams);
    }
  };

  const selectedClient = useMemo(
    () => clientList.find((c) => c.id === selectedClientId) ?? clientList[0] ?? null,
    [clientList, selectedClientId],
  );

  const selectedProject = useMemo(
    () => (selectedClient ? projects.find((p) => p.customer_id === selectedClient.id) ?? null : null),
    [projects, selectedClient],
  );

  const projectWorkstreams = useMemo(
    () =>
      selectedProject
        ? workstreams
            .filter((w) => w.project_id === selectedProject.id)
            .sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0))
        : [],
    [workstreams, selectedProject],
  );

  const stats = useMemo(
    () => computePortalStats(projectWorkstreams, selectedProject?.overall_percent ?? 0),
    [projectWorkstreams, selectedProject],
  );

  const openEditClient = () => {
    if (!selectedClient) return;
    setEcName(selectedClient.name ?? "");
    setEcEmail(selectedClient.email);
    setEcPhone(selectedClient.phone ?? "");
    setEcPassword("");
    setShowEditClient((v) => !v);
  };

  const saveClientDetails = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedClient) return;
    setSavingId("edit-client");
    try {
      const res = await fetch("/svc/admin/clients/" + selectedClient.id, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: ecName,
          email: ecEmail,
          phone: ecPhone,
          password: ecPassword.trim() || undefined,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        notify(data.error ?? "Could not update client.", "err");
      } else {
        notify("Client contact details updated.");
        setShowEditClient(false);
        await reloadOverview();
      }
    } finally {
      setSavingId(null);
    }
  };

  const createClient = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingId("new-client");
    try {
      const res = await fetch("/svc/admin/clients", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: ncName,
          email: ncEmail,
          phone: ncPhone,
          password: ncPassword,
          projectName: ncProjectName,
          projectRef: ncProjectRef,
          previewUrl: ncPreviewUrl,
          clientMeta: ncClientMeta,
          skipAcceptance: true,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { customerId?: string; error?: string };
      if (!res.ok) {
        notify(data.error ?? "Could not create client.", "err");
      } else {
        notify("Client account & project created.");
        setShowNewClient(false);
        setNcName("");
        setNcEmail("");
        setNcPhone("");
        setNcPassword("");
        setNcProjectName("");
        setNcProjectRef("");
        setNcPreviewUrl("");
        setNcClientMeta("");
        await reloadOverview();
        if (data.customerId) setSelectedClientId(data.customerId);
      }
    } finally {
      setSavingId(null);
    }
  };

  const copyMagicLink = async () => {
    if (!selectedClient) return;
    setSavingId("magic");
    try {
      const res = await fetch("/svc/admin/clients/" + selectedClient.id + "/magic-link", {
        method: "POST",
      });
      const data = (await res.json().catch(() => ({}))) as { url?: string; error?: string };
      if (!res.ok || !data.url) {
        notify(data.error ?? "Could not generate 1-tap link.", "err");
        return;
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(data.url);
      }
      setCopiedMagic(true);
      notify("1-Tap Magic Link copied to clipboard (valid 14 days).");
      setTimeout(() => setCopiedMagic(false), 2600);
    } finally {
      setSavingId(null);
    }
  };

  const updateProjectStage = async (stage: number) => {
    if (!selectedProject) return;
    setProjects((prev) =>
      prev.map((p) => (p.id === selectedProject.id ? { ...p, current_stage: stage } : p)),
    );
    const res = await fetch("/svc/admin/projects/" + selectedProject.id, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ current_stage: stage }),
    });
    if (res.ok) {
      notify("Project stage updated to " + STAGE_LABELS[stage - 1] + ".");
    } else {
      notify("Could not update stage.", "err");
    }
  };

  const patchLocalWorkstream = (id: string, patch: Partial<PortalWorkstream>) => {
    setWorkstreams((prev) => prev.map((w) => (w.id === id ? { ...w, ...patch } : w)));
  };

  const saveWorkstream = async (ws: PortalWorkstream) => {
    setSavingId(ws.id);
    try {
      const res = await fetch("/svc/admin/workstreams/" + ws.id, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: ws.name,
          status: ws.status,
          percent_complete: ws.percent_complete,
          invoice_status: ws.invoice_status,
          phase: ws.phase,
          stage_date: ws.stage_date,
          summary: ws.summary,
          deliverable_url: ws.deliverable_url,
          sort_order: ws.sort_order,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { overall_percent?: number; error?: string };
      if (!res.ok) {
        notify(data.error ?? "Save failed.", "err");
      } else {
        notify("Saved '" + ws.name + "' · Paid progress now " + (data.overall_percent ?? stats.paidProgressPercent) + "%.");
      }
    } finally {
      setSavingId(null);
    }
  };

  const deleteWorkstream = async (ws: PortalWorkstream) => {
    setSavingId("del-" + ws.id);
    try {
      const res = await fetch("/svc/admin/workstreams/" + ws.id, { method: "DELETE" });
      if (res.ok) {
        setWorkstreams((prev) => prev.filter((item) => item.id !== ws.id));
        notify("Removed '" + ws.name + "'.");
      } else {
        notify("Could not delete deliverable.", "err");
      }
    } finally {
      setSavingId(null);
    }
  };

  const addWorkstream = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProject || !nwName.trim()) return;
    setSavingId("add-ws");
    try {
      const res = await fetch("/svc/admin/workstreams", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          project_id: selectedProject.id,
          name: nwName.trim(),
          status: nwStatus,
          invoice_status: nwInvoice,
          percent_complete: nwPct,
          phase: nwPhase.trim(),
          stage_date: nwDate.trim(),
          deliverable_url: nwUrl.trim(),
          summary: nwSummary.trim(),
        }),
      });
      if (res.ok) {
        notify("Added deliverable '" + nwName.trim() + "'.");
        setShowAddWs(false);
        setNwName("");
        setNwPhase("");
        setNwDate("");
        setNwUrl("");
        setNwSummary("");
        setNwPct(0);
        await reloadOverview();
      } else {
        notify("Could not add deliverable.", "err");
      }
    } finally {
      setSavingId(null);
    }
  };

  const signOut = async () => {
    await fetch("/svc/auth/logout", { method: "POST" }).catch(() => {});
    // On the private admin subdomain, sign-out returns to its own sign-in.
    const onAdminHost = typeof window !== "undefined" && window.location.hostname === "admin.sabelalogic.co.za";
    if (onAdminHost) {
      window.location.assign("/");
    } else {
      router.push("/login");
    }
  };

  const changePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPwError("");
    if (!pwCurrent || !pwNext) {
      setPwError("Enter your current password and a new password.");
      return;
    }
    if (pwNext.length < 10) {
      setPwError("Your new password must be at least 10 characters.");
      return;
    }
    if (pwNext !== pwConfirm) {
      setPwError("The new passwords do not match.");
      return;
    }
    setSavingId("password");
    try {
      const res = await fetch("/svc/admin/password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword: pwCurrent, newPassword: pwNext }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setPwError(data.error ?? "Could not update your password right now.");
        return;
      }
      setPwCurrent("");
      setPwNext("");
      setPwConfirm("");
      setShowPasswordForm(false);
      notify("Password updated. Other signed-in sessions were signed out.");
    } catch {
      setPwError("Could not update your password right now.");
    } finally {
      setSavingId(null);
    }
  };

  return (
    <div className="sl-dot-grid min-h-screen overflow-x-hidden bg-ink font-sans-ui text-bone">
      {/* Toast Notification */}
      {toast && (
        <div
          className={
            "sl-portal-rise fixed top-4 right-4 z-[80] rounded-[10px] border px-4 py-3 font-mono text-[11px] font-semibold tracking-[0.05em] shadow-2xl backdrop-blur-xl " +
            (toast.tone === "ok"
              ? "border-emerald/45 bg-[#0c1612]/95 text-emerald"
              : "border-signal/50 bg-[#1a0d0c]/95 text-signal")
          }
        >
          {toast.text}
        </div>
      )}

      {/* Top Header */}
      <header className="sticky top-0 z-40 border-b border-hairline bg-ink/88 backdrop-blur-xl">
        <div className="mx-auto flex h-[62px] max-w-[1220px] items-center justify-between gap-3 px-4 sm:px-8">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-2.5 text-bone">
              <Image src="/brand/monogram.png" alt="Sabela Logic" width={18} height={28} className="block h-7 w-auto" />
              <span className="font-mono text-[13px] font-semibold tracking-[0.17em]">
                SABELA<span className="text-signal">.</span>LOGIC
              </span>
            </Link>
            <span className="rounded-full border border-amber/35 bg-amber/10 px-2.5 py-0.5 font-mono text-[9.5px] font-semibold tracking-[0.14em] text-amber">
              ADMIN ENGINE
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="hidden font-mono text-[11px] text-grey sm:inline">{adminName}</span>
            <button
              type="button"
              onClick={() => {
                setShowPasswordForm((v) => !v);
                setPwError("");
              }}
              aria-expanded={showPasswordForm}
              className="rounded-[7px] border border-hairline px-3 py-1.5 font-mono text-[10px] tracking-[0.12em] text-bone-dim transition-colors hover:border-hairline-hover hover:text-bone"
            >
              PASSWORD
            </button>
            <button
              type="button"
              onClick={() => void signOut()}
              className="rounded-[7px] border border-hairline px-3 py-1.5 font-mono text-[10px] tracking-[0.12em] text-bone-dim transition-colors hover:border-hairline-hover hover:text-bone"
            >
              SIGN OUT
            </button>
          </div>
        </div>
      </header>

      {showPasswordForm && (
        <div className="border-b border-hairline bg-ink-raised/70">
          <form
            onSubmit={changePassword}
            className="mx-auto flex max-w-[1220px] flex-col gap-3 px-4 py-5 sm:px-8"
            autoComplete="off"
          >
            <div className="font-mono text-[10.5px] font-semibold tracking-[0.14em] text-amber">CHANGE YOUR PASSWORD</div>
            <div className="grid gap-3 sm:grid-cols-3">
              <label className="flex flex-col gap-1.5">
                <span className="font-mono text-[10px] tracking-[0.14em] text-grey">CURRENT PASSWORD</span>
                <input
                  type="password"
                  value={pwCurrent}
                  onChange={(e) => setPwCurrent(e.target.value)}
                  autoComplete="current-password"
                  className="sl-field w-full rounded-[8px] border border-hairline bg-ink px-3.5 py-[11px] font-sans-ui text-[16px] text-bone focus:border-signal/70 sm:text-[14px]"
                />
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="font-mono text-[10px] tracking-[0.14em] text-grey">NEW PASSWORD (10+ CHARACTERS)</span>
                <input
                  type="password"
                  value={pwNext}
                  onChange={(e) => setPwNext(e.target.value)}
                  autoComplete="new-password"
                  className="sl-field w-full rounded-[8px] border border-hairline bg-ink px-3.5 py-[11px] font-sans-ui text-[16px] text-bone focus:border-signal/70 sm:text-[14px]"
                />
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="font-mono text-[10px] tracking-[0.14em] text-grey">CONFIRM NEW PASSWORD</span>
                <input
                  type="password"
                  value={pwConfirm}
                  onChange={(e) => setPwConfirm(e.target.value)}
                  autoComplete="new-password"
                  className="sl-field w-full rounded-[8px] border border-hairline bg-ink px-3.5 py-[11px] font-sans-ui text-[16px] text-bone focus:border-signal/70 sm:text-[14px]"
                />
              </label>
            </div>
            {pwError && (
              <div role="alert" className="font-sans-ui text-[12.5px] text-signal">
                {pwError}
              </div>
            )}
            <div className="flex flex-wrap gap-2">
              <button
                type="submit"
                disabled={savingId === "password"}
                className="rounded-[8px] bg-signal px-4 py-2 font-sans-ui text-[12.5px] font-semibold text-ink transition-colors hover:bg-signal-hover disabled:opacity-60"
              >
                {savingId === "password" ? "SAVING…" : "SAVE NEW PASSWORD"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowPasswordForm(false);
                  setPwError("");
                  setPwCurrent("");
                  setPwNext("");
                  setPwConfirm("");
                }}
                className="rounded-[8px] border border-hairline px-4 py-2 font-sans-ui text-[12.5px] text-bone-dim hover:text-bone"
              >
                CANCEL
              </button>
            </div>
          </form>
        </div>
      )}

      <main id="main-content" className="mx-auto max-w-[1220px] px-4 pt-7 pb-28 sm:px-8">
        {/* Client Switcher + New Client Button */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {clientList.map((c) => {
              const active = selectedClient?.id === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => {
                    setSelectedClientId(c.id);
                    setShowEditClient(false);
                  }}
                  className={
                    "rounded-[9px] border px-3.5 py-2 text-[13px] font-medium transition-all " +
                    (active
                      ? "border-signal/60 bg-signal/15 text-bone shadow-[0_0_20px_rgba(224,74,58,0.16)]"
                      : "border-hairline bg-ink-raised text-bone-dim hover:border-hairline-hover hover:text-bone")
                  }
                >
                  {c.name || c.email}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setShowNewClient((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-[9px] bg-signal px-4 py-2 text-[12.5px] font-semibold text-ink transition-colors hover:bg-signal-hover"
          >
            {showNewClient ? "Close Form" : "+ New Client"}
          </button>
        </div>

        {/* New Client Drawer */}
        <div className="sl-accordion mt-4" data-open={showNewClient ? "true" : "false"}>
          <div>
            <form
              onSubmit={createClient}
              className="rounded-[14px] border border-signal/30 bg-ink-raised p-5 sm:p-6"
            >
              <div className="mb-4 font-mono text-[10.5px] font-semibold tracking-[0.14em] text-signal">
                CREATE CLIENT ACCOUNT &amp; PROJECT
              </div>
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
                <input
                  required
                  value={ncName}
                  onChange={(e) => setNcName(e.target.value)}
                  placeholder="Client Name (e.g. After 8 Salon)"
                  className="rounded-[8px] border border-hairline bg-ink px-3 py-2.5 text-[13.5px] text-bone"
                />
                <input
                  required
                  type="email"
                  value={ncEmail}
                  onChange={(e) => setNcEmail(e.target.value)}
                  placeholder="Client Email / Gmail"
                  className="rounded-[8px] border border-hairline bg-ink px-3 py-2.5 text-[13.5px] text-bone"
                />
                <input
                  value={ncPhone}
                  onChange={(e) => setNcPhone(e.target.value)}
                  placeholder="Phone(s) e.g. 082 000 0000"
                  className="rounded-[8px] border border-hairline bg-ink px-3 py-2.5 text-[13.5px] text-bone"
                />
                <input
                  required
                  type="password"
                  value={ncPassword}
                  onChange={(e) => setNcPassword(e.target.value)}
                  placeholder="Initial Password (6+ chars)"
                  className="rounded-[8px] border border-hairline bg-ink px-3 py-2.5 text-[13.5px] text-bone"
                />
                <input
                  value={ncProjectName}
                  onChange={(e) => setNcProjectName(e.target.value)}
                  placeholder="Project Name"
                  className="rounded-[8px] border border-hairline bg-ink px-3 py-2.5 text-[13.5px] text-bone"
                />
                <input
                  value={ncProjectRef}
                  onChange={(e) => setNcProjectRef(e.target.value)}
                  placeholder="Ref (e.g. SL-A8-2026-01)"
                  className="rounded-[8px] border border-hairline bg-ink px-3 py-2.5 text-[13.5px] text-bone"
                />
                <input
                  value={ncPreviewUrl}
                  onChange={(e) => setNcPreviewUrl(e.target.value)}
                  placeholder="Live Preview URL (optional)"
                  className="rounded-[8px] border border-hairline bg-ink px-3 py-2.5 text-[13.5px] text-bone"
                />
                <input
                  value={ncClientMeta}
                  onChange={(e) => setNcClientMeta(e.target.value)}
                  placeholder="Business Meta (optional)"
                  className="rounded-[8px] border border-hairline bg-ink px-3 py-2.5 text-[13.5px] text-bone"
                />
              </div>
              <div className="mt-4 flex justify-end">
                <button
                  type="submit"
                  disabled={savingId === "new-client"}
                  className="rounded-[8px] bg-emerald px-5 py-2.5 font-mono text-[11px] font-semibold tracking-[0.08em] text-ink"
                >
                  {savingId === "new-client" ? "CREATING…" : "CREATE CLIENT →"}
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Selected Client & Project Summary */}
        {selectedClient && selectedProject && (
          <>
            <section className="sl-spotlight-card mt-5 rounded-[16px] p-5 sm:p-7">
              <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[10px] tracking-[0.14em] text-signal">
                      {selectedProject.project_ref || "ACTIVE PROJECT"}
                    </span>
                    <span className="font-mono text-[10.5px] text-grey">·</span>
                    <span className="font-mono text-[11px] text-bone-dim">{selectedClient.email}</span>
                    {selectedClient.phone && (
                      <>
                        <span className="font-mono text-[10.5px] text-grey">·</span>
                        <span className="font-mono text-[11px] text-emerald">{selectedClient.phone}</span>
                      </>
                    )}
                  </div>
                  <h1 className="mt-1.5 font-display text-[clamp(24px,3.2vw,34px)] font-normal text-bone">
                    {selectedClient.name} — {selectedProject.name}
                  </h1>
                  <div className="mt-2 font-mono text-[11.5px] text-bone-dim">
                    Paid Build Progress: <strong className="text-emerald">{stats.paidProgressPercent}%</strong> ·{" "}
                    {stats.paidCount} paid · {stats.proposalsCount} proposals
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => void copyMagicLink()}
                    disabled={savingId === "magic"}
                    className={
                      "inline-flex items-center gap-1.5 rounded-[9px] border px-3.5 py-2.5 font-mono text-[11px] font-semibold tracking-[0.06em] transition-all " +
                      (copiedMagic
                        ? "border-emerald bg-emerald text-ink"
                        : "border-emerald/40 bg-emerald/12 text-emerald hover:bg-emerald hover:text-ink")
                    }
                  >
                    {copiedMagic ? "✓ COPIED 1-TAP LINK!" : savingId === "magic" ? "GENERATING…" : "COPY 1-TAP LINK"}
                  </button>

                  <Link
                    href={"/portal?projectId=" + encodeURIComponent(selectedProject.id)}
                    target="_blank"
                    className="inline-flex items-center gap-1.5 rounded-[9px] border border-hairline-hover bg-ink px-3.5 py-2.5 font-mono text-[11px] tracking-[0.06em] text-bone transition-colors hover:border-bone/40"
                  >
                    PREVIEW PORTAL ↗
                  </Link>

                  <button
                    type="button"
                    onClick={openEditClient}
                    className="inline-flex items-center rounded-[9px] border border-hairline px-3.5 py-2.5 font-mono text-[11px] tracking-[0.06em] text-bone-dim transition-colors hover:border-hairline-hover hover:text-bone"
                  >
                    {showEditClient ? "CLOSE EDIT" : "EDIT CLIENT / PHONE"}
                  </button>
                </div>
              </div>

              {/* Edit Client Drawer */}
              <div className="sl-accordion mt-4" data-open={showEditClient ? "true" : "false"}>
                <div>
                  <form
                    onSubmit={saveClientDetails}
                    className="grid grid-cols-1 gap-3 rounded-[10px] border border-hairline bg-ink/80 p-4 sm:grid-cols-2 lg:grid-cols-5"
                  >
                    <input
                      value={ecName}
                      onChange={(e) => setEcName(e.target.value)}
                      placeholder="Client Name"
                      className="rounded-[7px] border border-hairline bg-ink-raised px-3 py-2 text-[13px] text-bone"
                    />
                    <input
                      type="email"
                      value={ecEmail}
                      onChange={(e) => setEcEmail(e.target.value)}
                      placeholder="Email / Gmail"
                      className="rounded-[7px] border border-hairline bg-ink-raised px-3 py-2 text-[13px] text-bone"
                    />
                    <input
                      value={ecPhone}
                      onChange={(e) => setEcPhone(e.target.value)}
                      placeholder="Phone(s) comma-separated"
                      className="rounded-[7px] border border-hairline bg-ink-raised px-3 py-2 text-[13px] text-bone"
                    />
                    <input
                      type="password"
                      value={ecPassword}
                      onChange={(e) => setEcPassword(e.target.value)}
                      placeholder="New Password (optional)"
                      className="rounded-[7px] border border-hairline bg-ink-raised px-3 py-2 text-[13px] text-bone"
                    />
                    <button
                      type="submit"
                      disabled={savingId === "edit-client"}
                      className="rounded-[7px] bg-signal px-4 py-2 font-mono text-[11px] font-semibold text-ink"
                    >
                      {savingId === "edit-client" ? "SAVING…" : "SAVE CLIENT"}
                    </button>
                  </form>
                </div>
              </div>

              {/* 5-Stage Selector */}
              <div className="mt-5 border-t border-hairline pt-4">
                <div className="mb-2.5 font-mono text-[10px] tracking-[0.14em] text-grey">
                  ACTIVE PROJECT STAGE (INSTANT UPDATE)
                </div>
                <div className="flex flex-wrap gap-2">
                  {STAGE_LABELS.map((label, idx) => {
                    const stNum = idx + 1;
                    const active = selectedProject.current_stage === stNum;
                    return (
                      <button
                        key={label}
                        type="button"
                        onClick={() => void updateProjectStage(stNum)}
                        className={
                          "rounded-[8px] border px-3 py-1.5 font-mono text-[11px] transition-colors " +
                          (active
                            ? "border-signal bg-signal text-ink font-semibold"
                            : "border-hairline bg-ink text-bone-dim hover:border-hairline-hover hover:text-bone")
                        }
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* Deliverables Live Editor */}
            <section className="mt-7">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="font-mono text-[10px] tracking-[0.16em] text-signal">LIVE DELIVERABLES</div>
                  <h2 className="mt-0.5 font-display text-[24px] font-normal text-bone">
                    Slide Progress &amp; Invoice Status
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setShowAddWs((v) => !v)}
                  className="rounded-[8px] border border-emerald/40 bg-emerald/12 px-3.5 py-2 font-mono text-[11px] font-semibold tracking-[0.06em] text-emerald transition-colors hover:bg-emerald hover:text-ink"
                >
                  {showAddWs ? "CLOSE FORM" : "+ ADD DELIVERABLE"}
                </button>
              </div>

              {/* Add Deliverable Drawer */}
              <div className="sl-accordion mb-5" data-open={showAddWs ? "true" : "false"}>
                <div>
                  <form
                    onSubmit={addWorkstream}
                    className="rounded-[14px] border border-emerald/30 bg-ink-raised p-5"
                  >
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                      <input
                        required
                        value={nwName}
                        onChange={(e) => setNwName(e.target.value)}
                        placeholder="Deliverable Name"
                        className="rounded-[8px] border border-hairline bg-ink px-3 py-2 text-[13px] text-bone"
                      />
                      <select
                        value={nwStatus}
                        onChange={(e) => setNwStatus(e.target.value)}
                        className="rounded-[8px] border border-hairline bg-ink px-3 py-2 text-[13px] text-bone"
                      >
                        {STATUS_OPTIONS.map((o) => (
                          <option key={o} value={o}>{o}</option>
                        ))}
                      </select>
                      <select
                        value={nwInvoice}
                        onChange={(e) => setNwInvoice(e.target.value)}
                        className="rounded-[8px] border border-hairline bg-ink px-3 py-2 text-[13px] text-bone"
                      >
                        {INVOICE_OPTIONS.map((o) => (
                          <option key={o} value={o}>{o}</option>
                        ))}
                      </select>
                      <input
                        type="number"
                        min={0}
                        max={100}
                        value={nwPct}
                        onChange={(e) => setNwPct(Number(e.target.value))}
                        placeholder="Progress %"
                        className="rounded-[8px] border border-hairline bg-ink px-3 py-2 text-[13px] text-bone"
                      />
                      <input
                        value={nwPhase}
                        onChange={(e) => setNwPhase(e.target.value)}
                        placeholder="Phase label"
                        className="rounded-[8px] border border-hairline bg-ink px-3 py-2 text-[13px] text-bone"
                      />
                      <input
                        value={nwDate}
                        onChange={(e) => setNwDate(e.target.value)}
                        placeholder="Milestone / Date"
                        className="rounded-[8px] border border-hairline bg-ink px-3 py-2 text-[13px] text-bone"
                      />
                      <input
                        value={nwUrl}
                        onChange={(e) => setNwUrl(e.target.value)}
                        placeholder="Live Deliverable URL (optional)"
                        className="rounded-[8px] border border-hairline bg-ink px-3 py-2 text-[13px] text-bone sm:col-span-2"
                      />
                      <textarea
                        rows={2}
                        value={nwSummary}
                        onChange={(e) => setNwSummary(e.target.value)}
                        placeholder="Short client-facing summary"
                        className="rounded-[8px] border border-hairline bg-ink px-3 py-2 text-[13px] text-bone sm:col-span-2 lg:col-span-4"
                      />
                    </div>
                    <div className="mt-3.5 flex justify-end">
                      <button
                        type="submit"
                        disabled={savingId === "add-ws"}
                        className="rounded-[8px] bg-emerald px-5 py-2 font-mono text-[11px] font-semibold text-ink"
                      >
                        {savingId === "add-ws" ? "ADDING…" : "ADD TO TRACKER"}
                      </button>
                    </div>
                  </form>
                </div>
              </div>

              {/* Workstream Cards */}
              <div className="flex flex-col gap-4">
                {projectWorkstreams.map((ws) => {
                  const pct = Math.max(0, Math.min(100, Number(ws.percent_complete) || 0));
                  return (
                    <div key={ws.id} className="sl-spotlight-card rounded-[14px] p-5">
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-3.5">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <input
                            value={ws.name}
                            onChange={(e) => patchLocalWorkstream(ws.id, { name: e.target.value })}
                            className="rounded-[6px] border border-transparent bg-transparent px-1 py-0.5 text-[16px] font-semibold text-bone hover:border-hairline focus:border-signal/60 focus:bg-ink"
                          />
                          {ws.review_requested_at && (
                            <span className="rounded-full border border-amber/45 bg-amber/15 px-2.5 py-0.5 font-mono text-[9.5px] font-semibold tracking-[0.08em] text-amber">
                              ★ CLIENT READY TO REVIEW
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            disabled={savingId === ws.id}
                            onClick={() => void saveWorkstream(ws)}
                            className="rounded-[7px] bg-signal px-4 py-1.5 font-mono text-[11px] font-semibold tracking-[0.06em] text-ink transition-colors hover:bg-signal-hover disabled:opacity-50"
                          >
                            {savingId === ws.id ? "SAVING…" : "SAVE"}
                          </button>
                          <button
                            type="button"
                            disabled={savingId === "del-" + ws.id}
                            onClick={() => void deleteWorkstream(ws)}
                            className="rounded-[7px] border border-hairline px-3 py-1.5 font-mono text-[10.5px] text-grey transition-colors hover:border-signal/50 hover:text-signal"
                          >
                            DELETE
                          </button>
                        </div>
                      </div>

                      {/* Live Slider + Presets + Preview Bar */}
                      <div className="mt-4 grid grid-cols-1 items-center gap-4 lg:grid-cols-[1.35fr_1fr_1fr]">
                        <div className="rounded-[10px] border border-hairline bg-ink/80 p-3.5">
                          <div className="mb-2 flex items-center justify-between gap-2">
                            <span className="font-mono text-[10px] tracking-[0.14em] text-grey">PROGRESS %</span>
                            <div className="flex items-center gap-1.5">
                              {PCT_PRESETS.map((preset) => (
                                <button
                                  key={preset}
                                  type="button"
                                  onClick={() =>
                                    patchLocalWorkstream(ws.id, {
                                      percent_complete: preset,
                                      status: preset === 100 ? "Completed" : ws.status,
                                    })
                                  }
                                  className={
                                    "rounded-[5px] border px-2 py-0.5 font-mono text-[10px] transition-colors " +
                                    (pct === preset
                                      ? "border-signal bg-signal text-ink font-semibold"
                                      : "border-hairline bg-ink-raised text-bone-dim hover:border-hairline-hover")
                                  }
                                >
                                  {preset}%
                                </button>
                              ))}
                            </div>
                          </div>

                          <div className="flex items-center gap-3">
                            <input
                              type="range"
                              min={0}
                              max={100}
                              value={pct}
                              onChange={(e) =>
                                patchLocalWorkstream(ws.id, { percent_complete: Number(e.target.value) })
                              }
                              className="h-2 flex-1 cursor-pointer accent-[#e04a3a]"
                            />
                            <input
                              type="number"
                              min={0}
                              max={100}
                              value={pct}
                              onChange={(e) =>
                                patchLocalWorkstream(ws.id, {
                                  percent_complete: Math.max(0, Math.min(100, Number(e.target.value) || 0)),
                                })
                              }
                              className="w-[64px] rounded-[6px] border border-hairline bg-ink-raised px-2 py-1 text-center font-mono text-[13px] font-semibold text-bone"
                            />
                          </div>

                          <div className="mt-2.5 h-[6px] w-full overflow-hidden rounded-full bg-bone/[0.08]">
                            <div
                              className="sl-bar-fill h-full rounded-full"
                              style={{
                                width: pct + "%",
                                background:
                                  pct >= 100
                                    ? "linear-gradient(90deg, #10b981, #34d399)"
                                    : "linear-gradient(90deg, #e04a3a, #f2a93b)",
                              }}
                            />
                          </div>
                        </div>

                        <label className="flex flex-col gap-1.5">
                          <span className="font-mono text-[10px] tracking-[0.14em] text-grey">WORKSTREAM STATUS</span>
                          <select
                            value={ws.status}
                            onChange={(e) => patchLocalWorkstream(ws.id, { status: e.target.value })}
                            className="rounded-[8px] border border-hairline bg-ink px-3 py-2.5 text-[13px] text-bone"
                          >
                            {STATUS_OPTIONS.map((o) => (
                              <option key={o} value={o}>{o}</option>
                            ))}
                          </select>
                        </label>

                        <label className="flex flex-col gap-1.5">
                          <span className="font-mono text-[10px] tracking-[0.14em] text-grey">INVOICE STATUS</span>
                          <select
                            value={ws.invoice_status}
                            onChange={(e) => patchLocalWorkstream(ws.id, { invoice_status: e.target.value })}
                            className="rounded-[8px] border border-hairline bg-ink px-3 py-2.5 text-[13px] text-bone"
                          >
                            {INVOICE_OPTIONS.map((o) => (
                              <option key={o} value={o}>{o}</option>
                            ))}
                          </select>
                        </label>
                      </div>

                      {/* Metadata & Summary Inputs */}
                      <div className="mt-3.5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                        <input
                          value={ws.phase}
                          onChange={(e) => patchLocalWorkstream(ws.id, { phase: e.target.value })}
                          placeholder="Phase label"
                          className="rounded-[8px] border border-hairline bg-ink px-3 py-2 text-[12.5px] text-bone"
                        />
                        <input
                          value={ws.stage_date}
                          onChange={(e) => patchLocalWorkstream(ws.id, { stage_date: e.target.value })}
                          placeholder="Milestone / Date"
                          className="rounded-[8px] border border-hairline bg-ink px-3 py-2 text-[12.5px] text-bone"
                        />
                        <input
                          value={ws.deliverable_url}
                          onChange={(e) => patchLocalWorkstream(ws.id, { deliverable_url: e.target.value })}
                          placeholder="Deliverable URL (optional)"
                          className="rounded-[8px] border border-hairline bg-ink px-3 py-2 text-[12.5px] text-bone"
                        />
                        <textarea
                          rows={2}
                          value={ws.summary}
                          onChange={(e) => patchLocalWorkstream(ws.id, { summary: e.target.value })}
                          placeholder="Client-facing summary"
                          className="rounded-[8px] border border-hairline bg-ink px-3 py-2 text-[12.5px] text-bone sm:col-span-3"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          </>
        )}
        {/* Recent Blueprint Leads from Live System Configurator */}
        <section className="mt-10 rounded-[14px] border border-hairline bg-ink-raised p-5">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-3">
            <div>
              <div className="font-mono text-[10px] tracking-[0.18em] text-signal">
                LIVE SYSTEM CONFIGURATOR
              </div>
              <h2 className="mt-0.5 font-display text-[20px] font-bold text-bone">
                Recent Blueprint Leads ({blueprintLeads.length})
              </h2>
            </div>
            <span className="font-mono text-[10.5px] text-grey">Read-only · Latest 20 submissions</span>
          </div>

          {blueprintLeads.length === 0 ? (
            <p className="py-4 text-[13px] text-grey">
              No blueprint submissions yet. Leads from the homepage and /start-a-build configurator will appear here.
            </p>
          ) : (
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {blueprintLeads.map((lead) => {
                let mods: string[] = [];
                try {
                  const parsed = JSON.parse(lead.modules_json);
                  if (Array.isArray(parsed)) mods = parsed.map(String);
                } catch {
                  mods = [];
                }
                const isPaid = lead.paystack_status === "paid";
                return (
                  <div
                    key={lead.id}
                    className="rounded-[10px] border border-hairline bg-ink/80 p-4 text-[12.5px]"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-semibold text-bone">
                        {lead.reference_code} · {lead.business_name}
                      </span>
                      <span
                        className={
                          "rounded-full border px-2.5 py-0.5 font-mono text-[9.5px] font-semibold tracking-[0.08em] " +
                          (isPaid
                            ? "border-emerald/50 bg-emerald/15 text-emerald"
                            : "border-amber/40 bg-amber/12 text-amber")
                        }
                      >
                        {isPaid ? "KICKOFF PAID" : "AWAITING KICKOFF"}
                      </span>
                    </div>
                    <div className="mt-1.5 text-bone-dim">
                      {lead.contact_name} · {lead.whatsapp} · {lead.email}
                    </div>
                    <div className="mt-2 flex flex-wrap items-center gap-2 font-mono text-[11px]">
                      <span className="font-semibold text-bone">
                        R{Math.round(lead.estimate_zar).toLocaleString("en-ZA")}
                      </span>
                      <span className="text-grey">· {lead.timeline_label}</span>
                      <span className="text-grey">· {mods.join(", ")}</span>
                    </div>
                    {lead.notes && (
                      <p className="mt-1.5 text-[11.5px] text-grey">&ldquo;{lead.notes}&rdquo;</p>
                    )}
                    <div className="mt-2 font-mono text-[10px] text-grey-dark">{lead.created_at}</div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
