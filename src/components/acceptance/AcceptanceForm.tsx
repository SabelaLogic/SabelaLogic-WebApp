"use client";

import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";

interface AcceptanceFormProps {
  clientName: string;
  projectName?: string;
  projectRef?: string;
}

export function AcceptanceForm({
  clientName,
  projectName = "Your Digital Build",
  projectRef,
}: AcceptanceFormProps) {
  const router = useRouter();
  const [ackTerms, setAckTerms] = useState(false);
  const [ackPrivacy, setAckPrivacy] = useState(false);
  const [signName, setSignName] = useState(clientName);
  const [signRole, setSignRole] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const canSubmit = ackTerms && ackPrivacy && signName.trim().length > 1 && !submitting;

  const handleAccept = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) {
      setError("Please confirm both acknowledgements and enter your name to continue.");
      return;
    }
    setSubmitting(true);
    setError("");
    try {
      const res = await fetch("/svc/acceptance", { method: "POST" });
      if (!res.ok) {
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        setError(data.error ?? "Could not complete onboarding just now. Please try again.");
        setSubmitting(false);
        return;
      }
      router.push("/portal");
    } catch {
      setError("Could not reach the portal right now. Please try again shortly.");
      setSubmitting(false);
    }
  };

  return (
    <div className="sl-dot-grid min-h-screen bg-ink px-4 py-12 font-sans-ui text-bone">
      <div className="mx-auto max-w-[680px]">
        <div className="mb-8 flex items-center justify-between border-b border-hairline pb-5">
          <div className="flex items-center gap-3">
            <Image src="/brand/monogram.png" alt="Sabela Logic" width={18} height={28} className="block h-7 w-auto" />
            <span className="font-mono text-[13px] font-semibold tracking-[0.17em] text-bone">
              SABELA<span className="text-signal">.</span>LOGIC
            </span>
          </div>
          {projectRef && (
            <span className="rounded-full border border-hairline bg-ink-raised px-3 py-1 font-mono text-[10px] tracking-[0.12em] text-grey">
              REF · {projectRef}
            </span>
          )}
        </div>

        <div className="sl-beam-frame">
          <div className="sl-beam-inner p-6 sm:p-9">
            <div className="mb-2 font-mono text-[10px] tracking-[0.18em] text-signal">
              CLIENT PORTAL ONBOARDING
            </div>
            <h1 className="font-display text-[clamp(26px,4vw,36px)] leading-[1.15] font-normal text-bone">
              Welcome, {clientName}
            </h1>
            <p className="mt-2.5 text-[14px] leading-[1.7] text-bone-dim">
              Before opening your live build tracker for <strong className="text-bone">{projectName}</strong>,
              please confirm our standard engagement and confidentiality terms below.
            </p>

            <div className="mt-6 space-y-4 rounded-[10px] border border-hairline bg-ink/80 p-5 text-[13px] leading-[1.7] text-bone-dim">
              <div>
                <h2 className="mb-1 font-mono text-[11px] font-semibold tracking-[0.12em] text-bone">
                  1. SCOPE, MILESTONES &amp; TRANSPARENCY
                </h2>
                <p>
                  Your client portal displays each agreed deliverable, its current completion percentage, and its
                  invoice status. Optional add-ons are clearly marked as proposals awaiting your review and are never
                  billed without your written go-ahead.
                </p>
              </div>
              <div>
                <h2 className="mb-1 font-mono text-[11px] font-semibold tracking-[0.12em] text-bone">
                  2. PRIVACY &amp; POPIA COMPLIANCE
                </h2>
                <p>
                  SabelaLogic treats all business details, brand assets, and customer information shared during this
                  engagement as strictly confidential in line with South Africa&rsquo;s Protection of Personal
                  Information Act (POPIA).
                </p>
              </div>
            </div>

            <form onSubmit={handleAccept} className="mt-6 space-y-4">
              <label className="flex cursor-pointer items-start gap-3 rounded-[9px] border border-hairline bg-ink/60 p-3.5 text-[13px] text-bone-dim transition-colors hover:border-hairline-hover">
                <input
                  type="checkbox"
                  checked={ackTerms}
                  onChange={(e) => setAckTerms(e.target.checked)}
                  className="mt-0.5 h-4 w-4 accent-[#e04a3a]"
                />
                <span>I confirm the engagement scope and portal tracking terms for {projectName}.</span>
              </label>

              <label className="flex cursor-pointer items-start gap-3 rounded-[9px] border border-hairline bg-ink/60 p-3.5 text-[13px] text-bone-dim transition-colors hover:border-hairline-hover">
                <input
                  type="checkbox"
                  checked={ackPrivacy}
                  onChange={(e) => setAckPrivacy(e.target.checked)}
                  className="mt-0.5 h-4 w-4 accent-[#e04a3a]"
                />
                <span>I acknowledge SabelaLogic&rsquo;s confidentiality and POPIA data handling practices.</span>
              </label>

              <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-2">
                <label className="flex flex-col gap-1.5">
                  <span className="font-mono text-[10px] tracking-[0.14em] text-grey">FULL NAME</span>
                  <input
                    type="text"
                    value={signName}
                    onChange={(e) => setSignName(e.target.value)}
                    placeholder="Your full name"
                    className="rounded-[8px] border border-hairline bg-ink px-3.5 py-2.5 text-[14px] text-bone focus:border-signal/70"
                  />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="font-mono text-[10px] tracking-[0.14em] text-grey">ROLE / TITLE (OPTIONAL)</span>
                  <input
                    type="text"
                    value={signRole}
                    onChange={(e) => setSignRole(e.target.value)}
                    placeholder="Director / Founder"
                    className="rounded-[8px] border border-hairline bg-ink px-3.5 py-2.5 text-[14px] text-bone focus:border-signal/70"
                  />
                </label>
              </div>

              {error && (
                <div className="rounded-[8px] border border-signal/35 bg-signal/10 px-3.5 py-2.5 text-[12.5px] text-signal">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={!canSubmit}
                className="mt-2 flex w-full items-center justify-center rounded-[8px] bg-signal px-6 py-3.5 text-[13.5px] font-semibold tracking-[0.05em] text-ink transition-colors hover:bg-signal-hover disabled:cursor-not-allowed disabled:opacity-45"
              >
                {submitting ? "OPENING PORTAL…" : "CONFIRM & OPEN MY BUILD TRACKER →"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
