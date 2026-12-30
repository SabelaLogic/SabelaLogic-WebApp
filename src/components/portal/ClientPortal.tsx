"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { isProposalItem, type PortalState, type PortalWorkstream } from "@/lib/portal-data";
import { IxoAssistant } from "@/components/portal/IxoAssistant";

const STAGES = [
  { num: 1, code: "01", label: "Deposit", desc: "Scope locked & slot reserved" },
  { num: 2, code: "02", label: "Onboarding", desc: "Brand assets & access confirmed" },
  { num: 3, code: "03", label: "Build", desc: "Active engineering & live previews" },
  { num: 4, code: "04", label: "Go-Live", desc: "Domain, launch & final checks" },
  { num: 5, code: "05", label: "Retainer", desc: "Ongoing care & growth upgrades" },
] as const;

type FilterKey = "all" | "paid" | "proposals";

function formatSyncTime(iso: string): string {
  try {
    return new Intl.DateTimeFormat("en-ZA", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
      timeZone: "Africa/Johannesburg",
    }).format(new Date(iso));
  } catch {
    return "Just now";
  }
}

function useAnimatedNumber(target: number, durationMs = 850): number {
  const [val, setVal] = useState(0);
  const prevRef = useRef(0);

  useEffect(() => {
    const startVal = prevRef.current;
    const diff = target - startVal;
    if (diff === 0) {
      setVal(target);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / durationMs);
      // Cubic ease-out
      const eased = 1 - Math.pow(1 - t, 3);
      const next = Math.round(startVal + diff * eased);
      setVal(next);
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        prevRef.current = target;
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, durationMs]);

  return val;
}

function StatusBadge({ status }: { status: string }) {
  const s = (status || "").toLowerCase();
  if (s.includes("complete")) {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald/35 bg-emerald/12 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-[0.08em] text-emerald">
        <span className="h-1.5 w-1.5 rounded-full bg-emerald" />
        COMPLETED
      </span>
    );
  }
  if (s.includes("progress")) {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-blue/35 bg-blue/12 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-[0.08em] text-blue">
        <span className="h-1.5 w-1.5 rounded-full bg-blue" />
        IN PROGRESS
      </span>
    );
  }
  if (s.includes("proposed") || s.includes("awaiting review")) {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-amber/35 bg-amber/10 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-[0.08em] text-amber">
        <span className="h-1.5 w-1.5 rounded-full bg-amber" />
        PROPOSED · REVIEW
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-signal/35 bg-signal/12 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-[0.08em] text-signal-hover">
      <span className="h-1.5 w-1.5 rounded-full bg-signal" />
      PENDING
    </span>
  );
}

function InvoiceBadge({ status }: { status: string }) {
  const s = (status || "").toLowerCase();
  if (s === "paid") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-[7px] border border-emerald/40 bg-emerald/14 px-2.5 py-1 font-mono text-[10.5px] font-semibold tracking-[0.07em] text-emerald shadow-[0_0_16px_rgba(52,211,153,0.12)]">
        <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 6 9 17l-5-5" />
        </svg>
        PAID
      </span>
    );
  }
  if (s.includes("review")) {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-[7px] border border-amber/35 bg-amber/10 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-[0.06em] text-amber">
        <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 2" />
        </svg>
        AWAITING REVIEW
      </span>
    );
  }
  if (s === "free" || s.startsWith("free")) {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-[7px] border border-emerald/40 bg-emerald/10 px-2.5 py-1 font-mono text-[10.5px] font-semibold tracking-[0.07em] text-emerald">
        FREE · R0.00
      </span>
    );
  }
  if (s === "unbilled") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-[7px] border border-hairline-hover bg-ink px-2.5 py-1 font-mono text-[10px] tracking-[0.06em] text-grey">
        UNBILLED
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 rounded-[7px] border border-amber/35 bg-amber/12 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-[0.06em] text-amber">
      PENDING
    </span>
  );
}

export function ClientPortal({
  initialState,
  previewProjectId,
}: {
  initialState: PortalState;
  previewProjectId?: string;
}) {
  const router = useRouter();
  const [state, setState] = useState<PortalState>(initialState);
  const [filter, setFilter] = useState<FilterKey>("all");
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({});
  const [refreshing, setRefreshing] = useState(false);
  const [reviewBusy, setReviewBusy] = useState<string | null>(null);

  const animatedPercent = useAnimatedNumber(state.stats.paidProgressPercent, 900);

  const refreshState = useCallback(async () => {
    setRefreshing(true);
    try {
      const qs = previewProjectId ? "?projectId=" + encodeURIComponent(previewProjectId) : "";
      const res = await fetch("/svc/portal/state" + qs, { cache: "no-store" });
      if (res.status === 401) {
        router.push("/login");
        return;
      }
      if (res.ok) {
        const next = (await res.json()) as PortalState;
        setState(next);
      }
    } catch {
      // Quietly keep last synced state on transient network hiccup
    } finally {
      setTimeout(() => setRefreshing(false), 380);
    }
  }, [previewProjectId, router]);

  useEffect(() => {
    const id = setInterval(() => {
      if (document.visibilityState === "visible") {
        void refreshState();
      }
    }, 30_000);
    return () => clearInterval(id);
  }, [refreshState]);

  const signOut = async () => {
    await fetch("/svc/auth/logout", { method: "POST" }).catch(() => {});
    router.push("/login");
  };

  const toggleReview = async (ws: PortalWorkstream) => {
    const nextInterested = !ws.review_requested_at;
    setReviewBusy(ws.id);
    try {
      const res = await fetch("/svc/portal/review", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ workstreamId: ws.id, interested: nextInterested }),
      });
      if (res.ok) {
        const data = (await res.json()) as { review_requested_at: string | null };
        setState((prev) => ({
          ...prev,
          workstreams: prev.workstreams.map((item) =>
            item.id === ws.id ? { ...item, review_requested_at: data.review_requested_at } : item,
          ),
        }));
      }
    } finally {
      setReviewBusy(null);
    }
  };

  const handleSpotlightMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", e.clientX - rect.left + "px");
    e.currentTarget.style.setProperty("--my", e.clientY - rect.top + "px");
  };

  const filteredWorkstreams = useMemo(() => {
    if (filter === "paid") return state.workstreams.filter((w) => !isProposalItem(w));
    if (filter === "proposals") return state.workstreams.filter((w) => isProposalItem(w));
    return state.workstreams;
  }, [filter, state.workstreams]);

  const toggleRow = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const project = state.project;
  const currentStage = project?.current_stage ?? 1;
  const ringRadius = 62;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference * (1 - Math.max(0, Math.min(100, animatedPercent)) / 100);

  const secondaryPreviewUrl = useMemo(() => {
    const extra = state.workstreams.find(
      (w) => w.deliverable_url && w.deliverable_url !== project?.preview_url,
    );
    return extra?.deliverable_url ?? "";
  }, [state.workstreams, project?.preview_url]);

  const filterIndex = filter === "all" ? 0 : filter === "paid" ? 1 : 2;

  return (
    <div className="sl-dot-grid relative min-h-screen overflow-x-hidden bg-ink font-sans-ui text-bone">
      {/* Subtle Ambient Aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -top-40 right-[-10%] h-[420px] w-[420px] rounded-full opacity-25 blur-[120px]"
        style={{
          background: "radial-gradient(circle, rgba(224,74,58,0.55) 0%, rgba(242,169,59,0.2) 55%, transparent 75%)",
          animation: "sl-ambient-float 16s ease-in-out infinite",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed bottom-[-120px] left-[-10%] h-[380px] w-[380px] rounded-full opacity-20 blur-[120px]"
        style={{
          background: "radial-gradient(circle, rgba(52,211,153,0.4) 0%, transparent 72%)",
          animation: "sl-ambient-float 20s ease-in-out infinite reverse",
        }}
      />

      {/* Sticky Top Header */}
      <header className="sticky top-0 z-40 border-b border-hairline/90 bg-ink/85 backdrop-blur-xl">
        <div className="mx-auto flex h-[62px] max-w-[1200px] items-center justify-between gap-3 px-4 sm:px-8">
          <Link href="/" className="flex items-center gap-2.5 text-bone">
            <Image src="/brand/monogram.png" alt="Sabela Logic" width={18} height={28} className="block h-7 w-auto" />
            <span className="font-mono text-[13px] font-semibold tracking-[0.17em]">
              SABELA<span className="text-signal">.</span>LOGIC
            </span>
          </Link>

          <div className="flex items-center gap-2 sm:gap-3">
            {/* Live Telemetry Pill */}
            <button
              type="button"
              onClick={() => void refreshState()}
              title="Click to sync latest updates"
              className="inline-flex items-center gap-2 rounded-full border border-emerald/25 bg-emerald/[0.08] px-3 py-1.5 font-mono text-[10px] tracking-[0.12em] text-emerald transition-colors hover:border-emerald/55 hover:bg-emerald/15"
            >
              <span
                className="h-2 w-2 rounded-full bg-emerald"
                style={{ animation: "sl-live-breathe 2.4s ease-in-out infinite" }}
              />
              <span className="hidden sm:inline">LIVE · SYNCED {formatSyncTime(state.syncedAt)}</span>
              <span className="sm:hidden">LIVE</span>
              <svg
                viewBox="0 0 24 24"
                width="12"
                height="12"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                className={refreshing ? "animate-spin" : ""}
              >
                <path d="M21 12a9 9 0 1 1-2.64-6.36" />
                <path d="M21 3v6h-6" />
              </svg>
            </button>

            {state.customer.role === "admin" && (
              <Link
                href="/admin"
                className="inline-flex items-center rounded-[7px] border border-amber/35 bg-amber/10 px-3 py-1.5 font-mono text-[10px] font-semibold tracking-[0.12em] text-amber transition-colors hover:bg-amber hover:text-ink"
              >
                ADMIN
              </Link>
            )}

            <button
              type="button"
              onClick={() => void signOut()}
              className="inline-flex items-center rounded-[7px] border border-hairline px-3 py-1.5 font-mono text-[10px] tracking-[0.12em] text-bone-dim transition-colors hover:border-hairline-hover hover:text-bone"
            >
              SIGN OUT
            </button>
          </div>
        </div>
      </header>

      <main id="main-content" className="relative z-10 mx-auto max-w-[1200px] px-4 pt-8 pb-28 sm:px-8 sm:pt-10">
        {!project ? (
          <div className="sl-spotlight-card rounded-[16px] p-10 text-center">
            <div className="font-mono text-[11px] tracking-[0.16em] text-signal">PORTAL READY</div>
            <h1 className="mt-3 font-display text-[32px] text-bone">Welcome, {state.customer.name}</h1>
            <p className="mx-auto mt-3 max-w-[460px] text-[14.5px] leading-[1.7] text-bone-dim">
              Your project workspace is being prepared. Reach out on WhatsApp if you need anything added right away.
            </p>
          </div>
        ) : (
          <>
            {/* Dramatic Hero Bento Card */}
            <section
              onMouseMove={handleSpotlightMove}
              className="sl-portal-rise sl-spotlight-card rounded-[18px] p-6 shadow-[0_24px_80px_rgba(0,0,0,0.55)] sm:p-9"
            >
              <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1fr_auto]">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex items-center gap-2 rounded-full border border-signal/35 bg-signal/12 px-3 py-1 font-mono text-[10px] font-semibold tracking-[0.14em] text-signal">
                      CLIENT BUILD TRACKER
                    </span>
                    <span className="rounded-full border border-hairline bg-ink px-3 py-1 font-mono text-[10px] tracking-[0.12em] text-bone-dim">
                      REF · {project.project_ref}
                    </span>
                  </div>

                  <p className="mt-4 font-mono text-[11.5px] tracking-[0.14em] text-grey uppercase">
                    {state.customer.name}
                  </p>
                  <h1 className="mt-1 font-display text-[clamp(28px,4.2vw,46px)] leading-[1.08] font-normal tracking-[-0.015em] text-bone">
                    {project.name}
                  </h1>

                  {project.client_meta && (
                    <p className="mt-3 max-w-[640px] font-mono text-[11.5px] leading-[1.6] tracking-[0.04em] text-bone-dim">
                      {project.client_meta}
                    </p>
                  )}

                  {/* Quick Action Links */}
                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    {project.preview_url && (
                      <a
                        href={project.preview_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-[9px] bg-signal px-4 py-2.5 text-[13px] font-semibold tracking-[0.03em] text-ink shadow-[0_6px_24px_rgba(224,74,58,0.3)] transition-all hover:-translate-y-0.5 hover:bg-signal-hover"
                      >
                        <span>Open Live Website</span>
                        <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2.3">
                          <path d="M7 17 17 7M7 7h10v10" />
                        </svg>
                      </a>
                    )}
                    {secondaryPreviewUrl && (
                      <a
                        href={secondaryPreviewUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-[9px] border border-hairline-hover bg-ink/80 px-4 py-2.5 text-[13px] font-medium text-bone transition-colors hover:border-bone/40 hover:bg-ink"
                      >
                        <span>View Requirements Page</span>
                        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M7 17 17 7M7 7h10v10" />
                        </svg>
                      </a>
                    )}
                    <a
                      href={
                        "https://wa.me/27748424596?text=" +
                        encodeURIComponent(
                          "Hi Lunga, checking in on our " + project.name + " build (" + project.project_ref + ").",
                        )
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-[9px] border border-emerald/30 bg-emerald/[0.08] px-4 py-2.5 text-[13px] font-medium text-emerald transition-colors hover:bg-emerald hover:text-ink"
                    >
                      <span>WhatsApp Studio</span>
                    </a>
                  </div>
                </div>

                {/* Animated SVG Progress Ring + Rolling Counter */}
                <div className="flex flex-col items-center justify-center rounded-[16px] border border-hairline bg-ink/80 px-7 py-6 lg:min-w-[248px]">
                  <div className="relative flex h-[156px] w-[156px] items-center justify-center">
                    <svg className="-rotate-90" width="156" height="156" viewBox="0 0 156 156">
                      <defs>
                        <linearGradient id="slRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#34D399" />
                          <stop offset="55%" stopColor="#F2A93B" />
                          <stop offset="100%" stopColor="#E04A3A" />
                        </linearGradient>
                      </defs>
                      <circle
                        cx="78"
                        cy="78"
                        r={ringRadius}
                        fill="none"
                        stroke="rgba(242,239,233,0.08)"
                        strokeWidth="10"
                      />
                      <circle
                        cx="78"
                        cy="78"
                        r={ringRadius}
                        fill="none"
                        stroke="url(#slRingGrad)"
                        strokeWidth="10"
                        strokeLinecap="round"
                        strokeDasharray={ringCircumference}
                        strokeDashoffset={ringOffset}
                        style={{
                          transition: "stroke-dashoffset 0.95s cubic-bezier(0.22, 1, 0.36, 1)",
                          filter: "drop-shadow(0 0 10px rgba(52, 211, 153, 0.35))",
                        }}
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                      <span className="font-mono text-[38px] leading-none font-semibold tracking-[-0.03em] text-bone">
                        {animatedPercent}
                        <span className="text-[20px] text-bone-dim">%</span>
                      </span>
                      <span className="mt-1.5 font-mono text-[9.5px] tracking-[0.16em] text-emerald">
                        PAID BUILD
                      </span>
                    </div>
                  </div>
                  <div className="mt-3 text-center font-mono text-[10.5px] leading-[1.55] text-bone-dim">
                    {state.stats.paidCount} paid deliverable{state.stats.paidCount === 1 ? "" : "s"}
                    {state.stats.proposalsCount > 0 && (
                      <>
                        <br />
                        <span className="text-amber">
                          + {state.stats.proposalsCount} proposal{state.stats.proposalsCount === 1 ? "" : "s"} awaiting review
                        </span>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </section>

            {/* 4 Uiverse-Style Gradient Glow Metric Tiles */}
            <section className="mt-6 grid grid-cols-2 gap-3.5 lg:grid-cols-4">
              <div
                className="sl-portal-rise sl-glow-tile"
                style={{
                  animationDelay: "0.06s",
                  ["--tile-from" as string]: "rgba(52,211,153,0.48)",
                  ["--tile-to" as string]: "rgba(52,211,153,0.12)",
                }}
              >
                <div className="sl-glow-tile-inner p-4 sm:p-5">
                  <div className="font-mono text-[10px] tracking-[0.14em] text-grey">COMPLETED</div>
                  <div className="mt-2 flex items-baseline justify-between">
                    <span className="font-mono text-[30px] font-semibold text-emerald">
                      {state.stats.completedCount}
                    </span>
                    <span className="font-mono text-[10.5px] text-bone-dim">LIVE &amp; PAID</span>
                  </div>
                </div>
              </div>

              <div
                className="sl-portal-rise sl-glow-tile"
                style={{
                  animationDelay: "0.11s",
                  ["--tile-from" as string]: "rgba(224,74,58,0.5)",
                  ["--tile-to" as string]: "rgba(242,169,59,0.2)",
                }}
              >
                <div className="sl-glow-tile-inner p-4 sm:p-5">
                  <div className="font-mono text-[10px] tracking-[0.14em] text-grey">PENDING (PAID)</div>
                  <div className="mt-2 flex items-baseline justify-between">
                    <span className="font-mono text-[30px] font-semibold text-bone">
                      {state.stats.pendingPaidCount}
                    </span>
                    <span className="font-mono text-[10.5px] text-signal-hover">IN QUEUE</span>
                  </div>
                </div>
              </div>

              <div
                className="sl-portal-rise sl-glow-tile"
                style={{
                  animationDelay: "0.16s",
                  ["--tile-from" as string]: "rgba(242,169,59,0.48)",
                  ["--tile-to" as string]: "rgba(224,74,58,0.14)",
                }}
              >
                <div className="sl-glow-tile-inner p-4 sm:p-5">
                  <div className="font-mono text-[10px] tracking-[0.14em] text-grey">PROPOSALS</div>
                  <div className="mt-2 flex items-baseline justify-between">
                    <span className="font-mono text-[30px] font-semibold text-amber">
                      {state.stats.proposalsCount}
                    </span>
                    <span className="font-mono text-[10.5px] text-amber">FOR REVIEW</span>
                  </div>
                </div>
              </div>

              <div
                className="sl-portal-rise sl-glow-tile"
                style={{
                  animationDelay: "0.21s",
                  ["--tile-from" as string]: "rgba(138,180,248,0.45)",
                  ["--tile-to" as string]: "rgba(52,211,153,0.18)",
                }}
              >
                <div className="sl-glow-tile-inner p-4 sm:p-5">
                  <div className="font-mono text-[10px] tracking-[0.14em] text-grey">BUILD STAGE</div>
                  <div className="mt-2 flex items-baseline justify-between">
                    <span className="font-mono text-[30px] font-semibold text-bone">
                      0{currentStage}
                      <span className="text-[16px] text-grey">/05</span>
                    </span>
                    <span className="font-mono text-[10.5px] text-blue">
                      {STAGES[currentStage - 1]?.label.toUpperCase()}
                    </span>
                  </div>
                </div>
              </div>
            </section>

            {/* 5-Stage Shimmering Pipeline */}
            <section
              onMouseMove={handleSpotlightMove}
              className="sl-portal-rise sl-spotlight-card mt-6 rounded-[16px] p-5 sm:p-7"
              style={{ animationDelay: "0.24s" }}
            >
              <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="font-mono text-[10px] tracking-[0.16em] text-signal">DELIVERY JOURNEY</div>
                  <h2 className="mt-0.5 font-display text-[22px] font-normal text-bone">5-Stage Build Pipeline</h2>
                </div>
                <span className="font-mono text-[11px] text-bone-dim">
                  Current phase:{" "}
                  <strong className="text-bone">
                    {STAGES[currentStage - 1]?.code} · {STAGES[currentStage - 1]?.label}
                  </strong>
                </span>
              </div>

              <div className="relative grid grid-cols-1 gap-3 sm:grid-cols-5">
                {/* Connecting Track (Desktop) */}
                <div className="pointer-events-none absolute top-[21px] right-[10%] left-[10%] hidden h-[3px] rounded-full bg-hairline sm:block">
                  <div
                    className="sl-energy-track h-full rounded-full bg-gradient-to-r from-emerald via-amber to-signal"
                    style={{
                      width: Math.max(0, Math.min(100, ((currentStage - 1) / 4) * 100)) + "%",
                      transition: "width 0.8s cubic-bezier(0.22, 1, 0.36, 1)",
                    }}
                  />
                </div>

                {STAGES.map((st) => {
                  const done = st.num < currentStage;
                  const active = st.num === currentStage;
                  return (
                    <div
                      key={st.num}
                      className={
                        "relative flex items-center gap-3 rounded-[11px] border p-3 sm:flex-col sm:items-start sm:gap-2.5 sm:border-transparent sm:bg-transparent sm:p-1 " +
                        (active
                          ? "border-signal/40 bg-signal/[0.06] sm:bg-transparent"
                          : done
                            ? "border-emerald/25 bg-emerald/[0.04] sm:bg-transparent"
                            : "border-hairline bg-ink/40 sm:bg-transparent")
                      }
                    >
                      <div
                        className={
                          "relative z-10 flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full border font-mono text-[11px] font-semibold " +
                          (done
                            ? "border-emerald bg-emerald text-ink"
                            : active
                              ? "border-signal bg-signal text-ink"
                              : "border-hairline-hover bg-ink text-grey")
                        }
                        style={active ? { animation: "sl-halo-breathe 2.6s ease-in-out infinite" } : undefined}
                      >
                        {done ? (
                          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2.8">
                            <path d="M20 6 9 17l-5-5" />
                          </svg>
                        ) : (
                          st.code
                        )}
                      </div>
                      <div>
                        <div
                          className={
                            "font-sans-ui text-[13.5px] font-semibold " +
                            (active ? "text-bone" : done ? "text-emerald" : "text-grey")
                          }
                        >
                          {st.label}
                        </div>
                        <div className="mt-0.5 text-[11.5px] leading-[1.4] text-bone-dim">{st.desc}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Deliverables & Invoice Tracker */}
            <section className="sl-portal-rise mt-8" style={{ animationDelay: "0.28s" }}>
              <div className="mb-4 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <div className="font-mono text-[10px] tracking-[0.16em] text-signal">
                    LIVE DELIVERABLES &amp; INVOICES
                  </div>
                  <h2 className="mt-1 font-display text-[26px] font-normal text-bone">
                    Workstreams &amp; Paid Status
                  </h2>
                </div>

                {/* Sliding-Indicator Filter Pills */}
                <div className="relative inline-grid grid-cols-3 rounded-[10px] border border-hairline bg-ink-raised p-1">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1 bottom-1 left-1 w-[calc((100%-8px)/3)] rounded-[7px] bg-signal/18 ring-1 ring-signal/45 transition-transform duration-300 ease-out"
                    style={{ transform: "translateX(" + filterIndex * 100 + "%)" }}
                  />
                  {(
                    [
                      ["all", "All (" + state.stats.total + ")"],
                      ["paid", "Paid (" + state.stats.paidCount + ")"],
                      ["proposals", "Proposals (" + state.stats.proposalsCount + ")"],
                    ] as const
                  ).map(([key, label]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setFilter(key)}
                      className={
                        "relative z-10 px-3 py-2 font-mono text-[10.5px] font-semibold tracking-[0.06em] transition-colors " +
                        (filter === key ? "text-bone" : "text-grey hover:text-bone-dim")
                      }
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Desktop Table Header */}
              <div className="hidden grid-cols-[minmax(220px,2.1fr)_150px_145px_minmax(150px,1.1fr)_150px] items-center gap-4 rounded-t-[14px] border border-b-0 border-hairline bg-[#121110] px-5 py-3.5 font-mono text-[10px] font-semibold tracking-[0.15em] text-grey lg:grid">
                <div>DELIVERABLE</div>
                <div>STATUS</div>
                <div>INVOICE STATUS</div>
                <div>PROGRESS</div>
                <div>NEXT STEP / DATE</div>
              </div>

              {/* Workstream Rows / Mobile Cards */}
              <div className="flex flex-col gap-3 lg:gap-0 lg:overflow-hidden lg:rounded-b-[14px] lg:border lg:border-hairline">
                {filteredWorkstreams.map((ws, idx) => {
                  const isOpen = Boolean(openIds[ws.id]);
                  const proposal = isProposalItem(ws);
                  const pct = Math.max(0, Math.min(100, Number(ws.percent_complete) || 0));
                  const barGradient =
                    pct >= 100
                      ? "linear-gradient(90deg, #10b981, #34d399)"
                      : proposal
                        ? "linear-gradient(90deg, #b47c24, #f2a93b)"
                        : "linear-gradient(90deg, #e04a3a, #f2a93b)";

                  const waProposalHref =
                    "https://wa.me/27748424596?text=" +
                    encodeURIComponent(
                      "Hi Lunga, we'd like to review and discuss the " +
                        ws.name +
                        " proposal for " +
                        state.customer.name +
                        ".",
                    );

                  return (
                    <div
                      key={ws.id}
                      onMouseMove={handleSpotlightMove}
                      className="sl-portal-rise sl-spotlight-card rounded-[14px] lg:rounded-none lg:border-0 lg:border-t lg:border-hairline lg:first:border-t-0"
                      style={{ animationDelay: 0.05 * idx + "s" }}
                    >
                      {/* Main Clickable Row */}
                      <button
                        type="button"
                        onClick={() => toggleRow(ws.id)}
                        aria-expanded={isOpen}
                        className="w-full px-4 py-4 text-left transition-colors hover:bg-bone/[0.02] sm:px-5 lg:grid lg:grid-cols-[minmax(220px,2.1fr)_150px_145px_minmax(150px,1.1fr)_150px] lg:items-center lg:gap-4"
                      >
                        {/* Col 1: Deliverable Name & Phase */}
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="font-sans-ui text-[15px] font-semibold text-bone">{ws.name}</span>
                              {ws.review_requested_at && (
                                <span className="rounded-full border border-emerald/35 bg-emerald/15 px-2 py-0.5 font-mono text-[9px] font-semibold tracking-[0.08em] text-emerald">
                                  REVIEW NOTED
                                </span>
                              )}
                            </div>
                            {ws.phase && (
                              <div className="mt-0.5 font-mono text-[10.5px] tracking-[0.04em] text-grey">
                                {ws.phase}
                              </div>
                            )}
                          </div>
                          <svg
                            viewBox="0 0 24 24"
                            width="16"
                            height="16"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            className={
                              "mt-1 flex-shrink-0 text-grey transition-transform duration-200 lg:hidden " +
                              (isOpen ? "rotate-180 text-signal" : "")
                            }
                          >
                            <path d="m6 9 6 6 6-6" />
                          </svg>
                        </div>

                        {/* Mobile Badges Strip */}
                        <div className="mt-3 flex flex-wrap items-center gap-2 lg:mt-0 lg:contents">
                          <div>
                            <StatusBadge status={ws.status} />
                          </div>
                          <div>
                            <InvoiceBadge status={ws.id === "ws-ixo-06-assistant" ? "Free" : ws.invoice_status} />
                          </div>
                        </div>

                        {/* Col 4: Progress Bar */}
                        <div className="mt-3.5 lg:mt-0">
                          <div className="mb-1.5 flex items-center justify-between font-mono text-[11px]">
                            <span className="text-grey lg:hidden">PROGRESS</span>
                            <span className={pct >= 100 ? "font-semibold text-emerald" : "font-semibold text-bone"}>
                              {pct}%
                            </span>
                          </div>
                          <div className="h-[7px] w-full overflow-hidden rounded-full bg-bone/[0.08]">
                            <div
                              className="sl-bar-fill h-full rounded-full"
                              style={{
                                width: Math.max(pct, pct > 0 ? 6 : 0) + "%",
                                background: barGradient,
                                boxShadow: pct >= 100 ? "0 0 12px rgba(52,211,153,0.45)" : undefined,
                              }}
                            />
                          </div>
                        </div>

                        {/* Col 5: Stage Date + Desktop Chevron */}
                        <div className="mt-3 flex items-center justify-between gap-2 lg:mt-0">
                          <span className="font-mono text-[11px] text-bone-dim">
                            {ws.stage_date || "In schedule"}
                          </span>
                          <svg
                            viewBox="0 0 24 24"
                            width="16"
                            height="16"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            className={
                              "hidden flex-shrink-0 text-grey transition-transform duration-200 lg:block " +
                              (isOpen ? "rotate-180 text-signal" : "")
                            }
                          >
                            <path d="m6 9 6 6 6-6" />
                          </svg>
                        </div>
                      </button>

                      {/* Smooth Expandable Detail Drawer */}
                      <div className="sl-accordion" data-open={isOpen ? "true" : "false"}>
                        <div>
                          <div className="border-t border-hairline/80 bg-ink/60 px-4 py-4 sm:px-6">
                            {ws.summary && (
                              <p className="max-w-[780px] text-[13.5px] leading-[1.7] text-bone-dim">{ws.summary}</p>
                            )}
                            <div className="mt-4 flex flex-wrap items-center gap-2.5">
                              {ws.deliverable_url && (
                                <a
                                  href={ws.deliverable_url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1.5 rounded-[8px] border border-emerald/35 bg-emerald/12 px-3.5 py-2 font-mono text-[11px] font-semibold tracking-[0.06em] text-emerald transition-colors hover:bg-emerald hover:text-ink"
                                >
                                  <span>OPEN LIVE LINK</span>
                                  <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2.2">
                                    <path d="M7 17 17 7M7 7h10v10" />
                                  </svg>
                                </a>
                              )}

                              {proposal && (
                                <>
                                  <a
                                    href={waProposalHref}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1.5 rounded-[8px] bg-signal px-3.5 py-2 font-mono text-[11px] font-semibold tracking-[0.06em] text-ink transition-colors hover:bg-signal-hover"
                                  >
                                    DISCUSS / APPROVE ON WHATSAPP →
                                  </a>
                                  <button
                                    type="button"
                                    disabled={reviewBusy === ws.id}
                                    onClick={() => void toggleReview(ws)}
                                    className={
                                      "inline-flex items-center gap-1.5 rounded-[8px] border px-3.5 py-2 font-mono text-[11px] font-semibold tracking-[0.06em] transition-colors " +
                                      (ws.review_requested_at
                                        ? "border-emerald/45 bg-emerald/15 text-emerald hover:bg-emerald/25"
                                        : "border-amber/40 bg-amber/10 text-amber hover:bg-amber hover:text-ink")
                                    }
                                  >
                                    {reviewBusy === ws.id
                                      ? "SAVING…"
                                      : ws.review_requested_at
                                        ? "✓ MARKED READY TO REVIEW"
                                        : "MARK READY TO REVIEW"}
                                  </button>
                                </>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <p className="mt-4 text-center font-mono text-[10.5px] tracking-[0.08em] text-grey">
                TAP ANY DELIVERABLE TO VIEW FULL DETAILS, LIVE PREVIEWS OR PROPOSAL APPROVAL ACTIONS
              </p>
            </section>
          </>
        )}
      </main>

      {project?.id === "proj-ixololwethu-01" && (
        <IxoAssistant projectId={state.customer.role === "admin" ? project.id : undefined} />
      )}
    </div>
  );
}
