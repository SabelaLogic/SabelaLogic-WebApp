"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

interface ApplicantDocument {
  name: string;
  state: "received" | "outstanding" | "needs_replacement";
}

interface ApplicantStatus {
  reference: string;
  label: string;
  loanCategory: string;
  stage: string;
  documents: ApplicantDocument[];
  updatedAt: string | null;
}

interface StatusSummary {
  trackingLive: boolean;
  applicants: ApplicantStatus[];
}

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
}

const QUICK_QUESTIONS = [
  "What documents do I need?",
  "Where do I send my documents?",
  "How do I settle early?",
  "Which repayment terms are available?",
  "What are the interest rates?",
];

const WELCOME =
  "Ask anything about your loan application, including loan amounts, repayment terms, documents, early settlement or how to apply.";

function docLabel(state: ApplicantDocument["state"]): string {
  if (state === "received") return "Received";
  if (state === "needs_replacement") return "Needs replacement";
  return "Outstanding";
}

export function IxoAssistant({ projectId }: { projectId?: string }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<StatusSummary | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([{ id: "welcome", role: "assistant", content: WELCOME }]);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const qs = projectId ? "?projectId=" + encodeURIComponent(projectId) : "";

  useEffect(() => {
    if (!open || status) return;
    let cancelled = false;
    fetch("/svc/portal/assistant" + qs, { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((raw: unknown) => {
        const data = raw as { status?: StatusSummary } | null;
        if (!cancelled && data?.status) setStatus(data.status);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [open, status, qs]);

  useEffect(() => {
    if (listRef.current) listRef.current.scrollTop = listRef.current.scrollHeight;
  }, [messages, busy, open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    const t = setTimeout(() => inputRef.current?.focus(), 250);
    return () => {
      window.removeEventListener("keydown", onKey);
      clearTimeout(t);
    };
  }, [open]);

  const send = useCallback(
    async (text: string) => {
      const question = text.trim();
      if (!question || busy) return;
      setError(null);
      setInput("");
      const history = messages
        .filter((m) => m.id !== "welcome")
        .slice(-6)
        .map((m) => ({ role: m.role, content: m.content }));
      setMessages((prev) => [...prev, { id: "u" + Date.now(), role: "user", content: question }]);
      setBusy(true);
      try {
        const res = await fetch("/svc/portal/assistant" + qs, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message: question, history }),
        });
        const data = (await res.json().catch(() => ({}))) as {
          reply?: string;
          error?: string;
          status?: StatusSummary;
        };
        if (res.status === 401) {
          router.push("/login");
          return;
        }
        if (!res.ok || !data.reply) {
          setError(data.error || "Sorry, something went wrong. Please try again, or WhatsApp 081 487 1681.");
        } else {
          setMessages((prev) => [...prev, { id: "a" + Date.now(), role: "assistant", content: data.reply as string }]);
          if (data.status) setStatus(data.status);
        }
      } catch {
        setError("Sorry, the assistant couldn't be reached. Please try again, or WhatsApp 081 487 1681.");
      } finally {
        setBusy(false);
      }
    },
    [busy, messages, qs, router],
  );

  return (
    <>
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open the Ixololwethu support assistant"
          className="fixed right-4 bottom-[76px] z-[70] inline-flex items-center gap-2.5 rounded-full border border-signal/40 bg-signal px-4 py-3 text-[13px] font-semibold text-ink shadow-[0_12px_40px_rgba(224,74,58,0.38)] transition-all hover:-translate-y-0.5 hover:bg-signal-hover sm:right-6 sm:bottom-[76px]"
        >
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-5.2A8 8 0 1 1 21 12Z" />
          </svg>
          <span>Ask Ixololwethu</span>
        </button>
      )}

      {open && (
        <div
          role="dialog"
          aria-modal="false"
          aria-label="Ixololwethu support assistant"
          className="sl-portal-rise fixed inset-x-0 bottom-0 z-[80] flex h-[92dvh] flex-col overflow-hidden rounded-t-[20px] border border-hairline bg-[#100f0e] shadow-[0_-20px_80px_rgba(0,0,0,0.7)] sm:inset-x-auto sm:right-6 sm:bottom-[76px] sm:h-[min(720px,calc(100dvh-100px))] sm:w-[420px] sm:rounded-[20px]"
        >
          {/* Header */}
          <div className="flex items-center justify-between gap-3 border-b border-hairline bg-[#141312] px-4 py-3.5 sm:px-5">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-full border border-signal/35 bg-signal/15 font-display text-[18px] text-signal">
                I
              </span>
              <div>
                <div className="font-display text-[18px] leading-tight text-bone">Ixololwethu Assistant</div>
                <div className="mt-0.5 flex items-center gap-1.5 font-mono text-[9.5px] tracking-[0.12em] text-emerald">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald" />
                  Help with your loan application
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close the assistant"
              className="grid h-9 w-9 place-items-center rounded-full border border-hairline text-bone-dim transition-colors hover:border-hairline-hover hover:text-bone"
            >
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          </div>

          <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4 sm:px-5">
            {/* Application status card */}
            <div className="rounded-[14px] border border-hairline bg-ink/70 p-3.5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[9.5px] font-semibold tracking-[0.14em] text-grey">YOUR APPLICATION STATUS</span>
                <span
                  className={
                    "rounded-full border px-2 py-0.5 font-mono text-[9px] font-semibold tracking-[0.08em] " +
                    (status?.trackingLive
                      ? "border-emerald/35 bg-emerald/12 text-emerald"
                      : "border-amber/35 bg-amber/10 text-amber")
                  }
                >
                  {status?.trackingLive ? "UP TO DATE" : "COMING SOON"}
                </span>
              </div>
              {status?.trackingLive ? (
                <div className="mt-2.5 space-y-3">
                  {status.applicants.map((a) => (
                    <div key={a.reference}>
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="text-[13px] font-semibold text-bone">
                          {a.label || "Application"} · {a.reference}
                        </span>
                        <span className="font-mono text-[10px] text-bone-dim">{a.stage}</span>
                      </div>
                      <ul className="mt-1.5 space-y-1">
                        {a.documents.map((d) => (
                          <li key={d.name} className="flex items-center justify-between gap-2 text-[12.5px] text-bone-dim">
                            <span>{d.name}</span>
                            <span
                              className={
                                d.state === "received"
                                  ? "text-emerald"
                                  : d.state === "needs_replacement"
                                    ? "text-signal-hover"
                                    : "text-amber"
                              }
                            >
                              {docLabel(d.state)}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="mt-2 text-[12.5px] leading-[1.6] text-bone-dim">
                  Document tracking will appear here once online document submission is available. Until then, send your
                  documents on WhatsApp <span className="text-bone">081 487 1681</span> or by email to{" "}
                  <span className="text-bone">ixololwethusolutions@gmail.com</span>.
                </p>
              )}
            </div>

            {messages.map((m) => (
              <div key={m.id} className={"flex " + (m.role === "user" ? "justify-end" : "justify-start")}>
                <div
                  className={
                    "max-w-[86%] rounded-[14px] px-3.5 py-2.5 text-[13.5px] leading-[1.6] whitespace-pre-line " +
                    (m.role === "user"
                      ? "rounded-br-[4px] bg-signal text-ink"
                      : "rounded-bl-[4px] border border-hairline bg-[#181715] text-bone")
                  }
                >
                  {m.content}
                </div>
              </div>
            ))}

            {busy && (
              <div className="flex justify-start" aria-live="polite">
                <div className="flex items-center gap-1.5 rounded-[14px] rounded-bl-[4px] border border-hairline bg-[#181715] px-3.5 py-3">
                  {[0, 1, 2].map((i) => (
                    <span
                      key={i}
                      className="h-1.5 w-1.5 animate-bounce rounded-full bg-bone-dim"
                      style={{ animationDelay: i * 0.15 + "s" }}
                    />
                  ))}
                  <span className="sr-only">Typing</span>
                </div>
              </div>
            )}

            {error && (
              <p role="alert" className="rounded-[10px] border border-amber/35 bg-amber/10 px-3 py-2 text-[12.5px] text-amber">
                {error}
              </p>
            )}
          </div>

          {/* Quick questions */}
          <div className="flex gap-2 overflow-x-auto border-t border-hairline px-4 py-2.5 sm:px-5">
            {QUICK_QUESTIONS.map((q) => (
              <button
                key={q}
                type="button"
                disabled={busy}
                onClick={() => void send(q)}
                className="flex-shrink-0 rounded-full border border-hairline bg-ink px-3 py-1.5 text-[12px] text-bone-dim transition-colors hover:border-signal/50 hover:text-bone disabled:opacity-50"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Composer */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void send(input);
            }}
            className="flex items-center gap-2 border-t border-hairline px-4 pt-3 pb-2 sm:px-5"
          >
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              maxLength={600}
              placeholder="Type your question…"
              aria-label="Your question"
              className="min-w-0 flex-1 rounded-[10px] border border-hairline bg-ink px-3.5 py-2.5 text-[13.5px] text-bone outline-none placeholder:text-grey focus:border-signal/60"
            />
            <button
              type="submit"
              disabled={busy || !input.trim()}
              aria-label="Send"
              className="grid h-[42px] w-[42px] flex-shrink-0 place-items-center rounded-[10px] bg-signal text-ink transition-colors hover:bg-signal-hover disabled:opacity-40"
            >
              <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m22 2-7 20-4-9-9-4Z" />
                <path d="M22 2 11 13" />
              </svg>
            </button>
          </form>

          <div className="flex flex-wrap items-center justify-between gap-2 px-4 pb-3 text-[11px] text-grey sm:px-5">
            <p className="leading-[1.5]">
              Please don&apos;t share ID numbers or bank details here. Your questions aren&apos;t saved in the portal.
            </p>
            <div className="flex gap-3 font-mono text-[10px] tracking-[0.06em]">
              <a href="https://wa.me/27814871681" target="_blank" rel="noopener noreferrer" className="text-emerald hover:underline">
                WhatsApp 081 487 1681
              </a>
              <a href="tel:+27740872448" className="text-bone-dim hover:underline">
                Call 074 087 2448
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
