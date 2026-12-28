"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Spinner } from "@/components/marketing/Spinner";

const LINE = "Welcome to SabelaLogic, your build is live.";
const PERKS = [
  { no: "01", label: "Live deliverable percentages synced straight from your build tracker" },
  { no: "02", label: "Clear paid invoice status alongside every active milestone" },
  { no: "03", label: "One-tap review & WhatsApp approval for proposed add-ons" },
];

export function LoginForm() {
  const router = useRouter();
  const [typed, setTyped] = useState(0);
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showHelp, setShowHelp] = useState(false);
  const [busy, setBusy] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const errParam = params.get("error");
      if (errParam === "link-expired" || errParam === "link-invalid") {
        setError("That access link has expired or is invalid. Sign in with your email/phone or request a new link below.");
      }
    }
    timerRef.current = setInterval(() => {
      setTyped((n) => {
        if (n >= LINE.length) {
          if (timerRef.current) clearInterval(timerRef.current);
          return n;
        }
        return n + 1;
      });
    }, 36);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!identifier.trim() || !password) {
      setError("Enter your email or phone number and your password to continue.");
      return;
    }
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/svc/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ identifier: identifier.trim(), password }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        accepted?: boolean;
        redirectTo?: string;
        error?: string;
      };
      if (!res.ok) {
        setBusy(false);
        setError(data.error ?? "Invalid email/phone or password.");
        return;
      }
      router.push(data.redirectTo ?? (data.accepted ? "/portal" : "/acceptance"));
    } catch {
      setBusy(false);
      setError("Could not reach the portal right now — try again shortly.");
    }
  };

  return (
    <div className="grid w-full max-w-[1020px] grid-cols-[repeat(auto-fit,minmax(310px,1fr))] items-center gap-[clamp(36px,6vw,84px)]">
      <div className="sl-portal-rise">
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-signal/30 bg-signal/10 px-3 py-1 font-mono text-[10px] tracking-[0.18em] text-signal">
          <span className="h-1.5 w-1.5 rounded-full bg-signal" />
          CLIENT PORTAL · LIVE TRACKER
        </div>
        <h1
          className="mb-[24px] min-h-[2.4em] font-display text-[clamp(34px,4.6vw,52px)] leading-[1.08] font-normal tracking-[-0.015em] text-bone"
          style={{ textWrap: "pretty" }}
        >
          {LINE.slice(0, typed)}
          <span
            className="ml-[3px] inline-block h-[0.9em] w-[3px] bg-signal align-[-0.09em]"
            style={{ animation: "sl-caret 1.06s steps(1) infinite" }}
          />
        </h1>
        <p className="mb-[32px] max-w-[420px] font-sans-ui text-[14.5px] leading-[1.75] text-bone-dim">
          Sign in with your Gmail, email address, or registered phone number to track every deliverable, paid
          invoice status, and upcoming milestone in real time.
        </p>
        <div className="flex max-w-[420px] flex-col gap-3.5 border-t border-hairline pt-7">
          {PERKS.map((k) => (
            <div key={k.no} className="flex items-baseline gap-3.5">
              <span className="flex-shrink-0 font-mono text-[10px] tracking-[0.14em] text-signal">{k.no}</span>
              <span className="font-sans-ui text-[13.5px] leading-[1.6] text-bone-dim">{k.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="sl-portal-rise sl-beam-frame shadow-[0_24px_80px_rgba(0,0,0,0.65)]" style={{ animationDelay: "0.12s" }}>
        <div className="sl-beam-inner p-[clamp(26px,3.4vw,40px)]">
          <div className="mb-[28px] flex items-center justify-between gap-3">
            <div>
              <span className="font-sans-ui text-[17px] font-semibold tracking-[-0.01em] text-bone">Sign in</span>
              <p className="mt-0.5 font-sans-ui text-[12px] text-grey">Gmail, email, or SA phone number</p>
            </div>
            <span className="flex items-center gap-2 rounded-full border border-emerald/25 bg-emerald/10 px-2.5 py-1 font-mono text-[9.5px] tracking-[0.14em] text-emerald">
              <span
                className="h-[6px] w-[6px] rounded-full bg-emerald"
                style={{ animation: "sl-live-breathe 2.4s ease-in-out infinite" }}
              />
              ONLINE
            </span>
          </div>

          <form onSubmit={submit} className="flex flex-col gap-5">
            <label className="flex flex-col gap-2">
              <span className="font-mono text-[10px] tracking-[0.16em] text-grey">EMAIL OR PHONE NUMBER</span>
              <input
                type="text"
                inputMode="email"
                value={identifier}
                onChange={(e) => {
                  setIdentifier(e.target.value);
                  setError("");
                }}
                placeholder="name@gmail.com or 082 000 0000"
                autoComplete="username"
                className="sl-field w-full rounded-[8px] border border-hairline bg-ink px-3.5 py-[13px] font-sans-ui text-[14.5px] text-bone transition-colors focus:border-signal/70"
              />
            </label>

            <label className="flex flex-col gap-2">
              <span className="flex items-center justify-between gap-3 font-mono text-[10px] tracking-[0.16em] text-grey">
                <span>PASSWORD / ACCESS PIN</span>
                <button
                  type="button"
                  onClick={() => setShowHelp((v) => !v)}
                  className="font-mono text-[9.5px] tracking-[0.12em] text-amber transition-colors hover:text-bone"
                >
                  {showHelp ? "HIDE HELP" : "FORGOT?"}
                </button>
              </span>
              <input
                type="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError("");
                }}
                placeholder="••••••••••••"
                autoComplete="current-password"
                className="sl-field w-full rounded-[8px] border border-hairline bg-ink px-3.5 py-[13px] font-sans-ui text-[14.5px] text-bone transition-colors focus:border-signal/70"
              />
            </label>

            <div className="sl-accordion" data-open={showHelp ? "true" : "false"}>
              <div>
                <div className="rounded-[9px] border border-amber/25 bg-amber/[0.06] p-3.5 font-sans-ui text-[12.5px] leading-[1.6] text-bone-dim">
                  <div className="mb-1 font-mono text-[10px] font-semibold tracking-[0.12em] text-amber">
                    NEED A RESET OR 1-TAP ACCESS LINK?
                  </div>
                  Message Lunga on WhatsApp at{" "}
                  <a
                    href="https://wa.me/27661472774?text=Hi%20Lunga%2C%20please%20send%20me%20a%20fresh%20SabelaLogic%20portal%20access%20link."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-emerald underline underline-offset-2"
                  >
                    +27 66 147 2774
                  </a>{" "}
                  or email{" "}
                  <a href="mailto:lunga@sabelalogic.co.za" className="font-semibold text-bone underline underline-offset-2">
                    lunga@sabelalogic.co.za
                  </a>
                  .
                </div>
              </div>
            </div>

            {error && (
              <div className="rounded-[8px] border border-signal/35 bg-signal/10 px-3.5 py-2.5 font-sans-ui text-[12.5px] leading-[1.55] text-signal">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={busy}
              className="sl-submit mt-1 flex w-full items-center justify-center gap-2.5 rounded-[8px] border-none bg-signal px-[22px] py-[14px] font-sans-ui text-[13.5px] font-semibold tracking-[0.05em] text-ink transition-all hover:bg-signal-hover disabled:opacity-60"
            >
              {busy && <Spinner className="sl-spinner-ink" />}
              {busy ? "SIGNING IN…" : "OPEN BUILD TRACKER →"}
            </button>
          </form>

          <div className="mt-[24px] border-t border-hairline pt-[20px] font-sans-ui text-[12.5px] leading-[1.65] text-grey">
            No portal access yet?{" "}
            <Link href="/start-a-build" className="text-bone underline underline-offset-2 hover:text-signal">
              Start a build
            </Link>{" "}
            and we&rsquo;ll issue your Gmail &amp; phone login at onboarding.
          </div>
        </div>
      </div>
    </div>
  );
}
