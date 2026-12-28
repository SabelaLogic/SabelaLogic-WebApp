"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

interface HelpItem {
  id: string;
  question: string;
  answer: string;
  href?: string;
  ctaLabel?: string;
}

const PORTAL_HELP: HelpItem[] = [
  {
    id: "progress",
    question: "How is Paid Build Progress calculated?",
    answer:
      "Your headline percentage tracks the average completion across your paid and active deliverables only. Optional proposals awaiting your review are tracked separately so they never drag down your paid progress.",
  },
  {
    id: "invoices",
    question: "What do the Invoice Status badges mean?",
    answer:
      "Paid means that deliverable is settled and active in the build queue. Pending means an invoice is awaiting payment. Awaiting Review marks an optional add-on proposal ready for your go-ahead.",
  },
  {
    id: "live",
    question: "How do live updates work?",
    answer:
      "This tracker refreshes automatically every 30 seconds while open, and you can tap Refresh anytime to pull the latest milestone changes immediately.",
  },
  {
    id: "proposals",
    question: "How do I approve a proposed add-on?",
    answer:
      "Tap any Proposed item in your tracker to expand its details, then click 'Mark Ready to Review' or 'Discuss on WhatsApp' to send a pre-filled note straight to Lunga.",
  },
];

const LOGIN_HELP: HelpItem[] = [
  {
    id: "signin",
    question: "Can I sign in with Gmail or my phone number?",
    answer:
      "Yes — enter either your registered email address (including Gmail) or your South African mobile number (e.g. 082 000 0000 or +27 82 000 0000) alongside your portal password.",
  },
  {
    id: "forgot",
    question: "Forgot your password or access link?",
    answer:
      "Message Lunga on WhatsApp at +27 66 147 2774 or email lunga@sabelalogic.co.za and we will issue a fresh 1-tap access link or reset your password right away.",
  },
  {
    id: "new",
    question: "Need portal credentials for a new build?",
    answer:
      "Portal logins are issued as soon as your project kicks off. Start a build to get your dedicated tracker.",
    href: "/start-a-build",
    ctaLabel: "Start a Build →",
  },
];

const ADMIN_HELP: HelpItem[] = [
  {
    id: "sliders",
    question: "How fast do slider updates show for clients?",
    answer:
      "As soon as you click Save on any deliverable, the client's overall Paid Build Progress recalculates automatically and appears on their live portal within seconds.",
  },
  {
    id: "magic",
    question: "How does the 1-Tap Magic Link work?",
    answer:
      "Tap 'Copy 1-Tap Link' on any client to generate a secure 14-day sign-in link you can paste straight into WhatsApp — no password typing needed.",
  },
  {
    id: "review",
    question: "What does the 'Client Ready to Review' tag mean?",
    answer:
      "When a client clicks 'Mark Ready to Review' on a proposed add-on in their portal, a golden indicator lights up right on that item here.",
  },
];

const GENERAL_HELP: HelpItem[] = [
  {
    id: "track",
    question: "Track my active build",
    answer:
      "Already working with SabelaLogic? Sign in with your Gmail or phone number to view live deliverable progress and invoice status.",
    href: "/login",
    ctaLabel: "Open Client Portal →",
  },
  {
    id: "payment",
    question: "How does project payment work?",
    answer:
      "Most builds start with a clear scope and deposit, followed by milestone delivery. Every paid item and optional add-on is tracked transparently in your client portal.",
  },
  {
    id: "start",
    question: "Start a new website or system",
    answer:
      "Tell us what you want to launch — websites, booking systems, client portals, or WhatsApp workflows — and we will reply with a clear plan.",
    href: "/start-a-build",
    ctaLabel: "Start a Build →",
  },
];

function HardHatWorkerSvg({ size = 40 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle cx="32" cy="32" r="30" fill="#121110" />
      <circle cx="32" cy="32" r="29" stroke="url(#slWorkerRing)" strokeWidth="1.5" strokeOpacity="0.85" />

      <path d="M13 58C14.5 47.5 22 43 32 43C42 43 49.5 47.5 51 58" fill="#E04A3A" />
      <path d="M25 43.5L32 52L39 43.5C36.8 43.1 34.5 43 32 43C29.5 43 27.2 43.1 25 43.5Z" fill="#1F1D1B" />
      <path d="M19.5 46.5L18.2 57.5" stroke="#F5B841" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M44.5 46.5L45.8 57.5" stroke="#F5B841" strokeWidth="2.8" strokeLinecap="round" />

      <rect x="28" y="37" width="8" height="7" rx="3.5" fill="#6E4630" />
      <circle cx="20.5" cy="31" r="2.8" fill="#6E4630" />
      <circle cx="43.5" cy="31" r="2.8" fill="#6E4630" />

      <rect x="21" y="20" width="22" height="20.5" rx="9.5" fill="#84543A" />
      <ellipse cx="25.5" cy="33.5" rx="2.2" ry="1.1" fill="#A86B4B" fillOpacity="0.55" />
      <ellipse cx="38.5" cy="33.5" rx="2.2" ry="1.1" fill="#A86B4B" fillOpacity="0.55" />

      <g className="sl-worker-eyes">
        <circle cx="27.5" cy="30" r="2" fill="#0B0A0A" />
        <circle cx="36.5" cy="30" r="2" fill="#0B0A0A" />
        <circle cx="28.1" cy="29.4" r="0.65" fill="#F2EFE9" />
        <circle cx="37.1" cy="29.4" r="0.65" fill="#F2EFE9" />
      </g>

      <path
        d="M28.2 35.2C29.4 36.8 34.6 36.8 35.8 35.2"
        stroke="#F2EFE9"
        strokeWidth="1.9"
        strokeLinecap="round"
      />

      <g className="sl-worker-hat" style={{ transformOrigin: "32px 22px" }}>
        <path
          d="M17.5 23.5C17.5 14.8 24 9.5 32 9.5C40 9.5 46.5 14.8 46.5 23.5H17.5Z"
          fill="url(#slHatGrad)"
        />
        <path
          d="M29.2 10C29.2 9 30.4 8.5 32 8.5C33.6 8.5 34.8 9 34.8 10V22H29.2V10Z"
          fill="#FAD375"
        />
        <rect x="18.2" y="20.6" width="27.6" height="2.6" rx="1.2" fill="#E04A3A" />
        <path
          d="M14.5 24.4C14.5 23.1 15.6 22.3 17 22.3H47C48.4 22.3 49.5 23.1 49.5 24.4C49.5 25.5 48.5 26.2 47.2 26.2H16.8C15.5 26.2 14.5 25.5 14.5 24.4Z"
          fill="#D99B26"
        />
      </g>

      <defs>
        <linearGradient id="slWorkerRing" x1="6" y1="6" x2="58" y2="58" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F5B841" />
          <stop offset="0.55" stopColor="#E04A3A" />
          <stop offset="1" stopColor="#34D399" />
        </linearGradient>
        <linearGradient id="slHatGrad" x1="20" y1="10" x2="44" y2="24" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FAD375" />
          <stop offset="0.55" stopColor="#F5B841" />
          <stop offset="1" stopColor="#D6941E" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function SiteForemanHelper() {
  const pathname = usePathname() || "/";
  const [onAdminHost, setOnAdminHost] = useState(false);
  useEffect(() => {
    setOnAdminHost(window.location.hostname === "admin.sabelalogic.co.za");
  }, []);
  const [open, setOpen] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const items = pathname.startsWith("/portal")
    ? PORTAL_HELP
    : pathname.startsWith("/login")
      ? LOGIN_HELP
      : pathname.startsWith("/admin")
        ? ADMIN_HELP
        : GENERAL_HELP;

  const contextLabel = pathname.startsWith("/portal")
    ? "PORTAL GUIDE"
    : pathname.startsWith("/login")
      ? "SIGN-IN HELP"
      : pathname.startsWith("/admin")
        ? "ADMIN QUICK TIPS"
        : "SITE HELPER";

  useEffect(() => {
    setExpandedId(items[0]?.id ?? null);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  const waHref =
    "https://wa.me/27661472774?text=" +
    encodeURIComponent("Hi Lunga, I have a quick question on SabelaLogic.");

  if (onAdminHost) return null;

  return (
    <div ref={containerRef} className="fixed right-3 bottom-[64px] z-[65] sm:right-3.5 sm:bottom-[64px] flex flex-col items-end">
      {open && (
        <div
          role="dialog"
          aria-label="Sabela Build Helper"
          className="sl-portal-rise mb-3 w-[min(332px,calc(100vw-28px))] overflow-hidden rounded-[14px] border border-[#f2efe9]/14 bg-[#0d0c0c]/95 text-bone shadow-[0_22px_60px_rgba(0,0,0,0.75)] backdrop-blur-xl"
        >
          <div className="flex items-center justify-between gap-3 border-b border-hairline px-4 py-3.5">
            <div className="flex items-center gap-2.5">
              <HardHatWorkerSvg size={34} />
              <div>
                <div className="font-sans-ui text-[13px] font-semibold leading-tight text-bone">
                  Sabela Build Helper
                </div>
                <div className="mt-0.5 flex items-center gap-1.5 font-mono text-[9.5px] tracking-[0.14em] text-amber">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald" />
                  {contextLabel}
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close helper"
              className="flex h-7 w-7 items-center justify-center rounded-full border border-hairline text-grey transition-colors hover:border-hairline-hover hover:text-bone"
            >
              <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="max-h-[300px] overflow-y-auto px-3 py-2.5">
            <div className="flex flex-col gap-1.5">
              {items.map((item) => {
                const isOpen = expandedId === item.id;
                const chevronClass =
                  "flex-shrink-0 text-grey transition-transform duration-200 " +
                  (isOpen ? "rotate-180 text-amber" : "");
                return (
                  <div
                    key={item.id}
                    className="rounded-[9px] border border-hairline/90 bg-ink/80 transition-colors hover:border-hairline-hover"
                  >
                    <button
                      type="button"
                      onClick={() => setExpandedId(isOpen ? null : item.id)}
                      className="flex w-full items-center justify-between gap-2 px-3 py-2.5 text-left font-sans-ui text-[12.5px] font-medium text-bone"
                    >
                      <span>{item.question}</span>
                      <svg
                        viewBox="0 0 24 24"
                        width="14"
                        height="14"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        className={chevronClass}
                      >
                        <path d="m6 9 6 6 6-6" />
                      </svg>
                    </button>
                    <div className="sl-accordion" data-open={isOpen ? "true" : "false"}>
                      <div>
                        <div className="border-t border-hairline/70 px-3 pt-2 pb-3 font-sans-ui text-[12px] leading-[1.6] text-bone-dim">
                          {item.answer}
                          {item.href && item.ctaLabel && (
                            <div className="mt-2.5">
                              <Link
                                href={item.href}
                                onClick={() => setOpen(false)}
                                className="inline-flex items-center gap-1 rounded-[6px] bg-signal/15 px-2.5 py-1.5 font-mono text-[10.5px] font-semibold tracking-[0.06em] text-signal transition-colors hover:bg-signal hover:text-ink"
                              >
                                {item.ctaLabel}
                              </Link>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex items-center justify-between gap-2 border-t border-hairline bg-ink/70 px-3.5 py-2.5">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-[7px] bg-emerald/15 px-3 py-2 font-mono text-[10.5px] font-semibold tracking-[0.06em] text-emerald transition-colors hover:bg-emerald hover:text-ink"
            >
              WHATSAPP LUNGA
            </a>
            <a
              href="mailto:lunga@sabelalogic.co.za"
              className="inline-flex items-center justify-center rounded-[7px] border border-hairline px-3 py-2 font-mono text-[10.5px] tracking-[0.06em] text-bone-dim transition-colors hover:border-hairline-hover hover:text-bone"
            >
              EMAIL
            </a>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close Sabela Build Helper" : "Open Sabela Build Helper"}
        aria-expanded={open}
        title="Need help? Ask the Sabela Build Helper"
        className="sl-worker-btn group relative flex h-11 w-11 items-center sm:h-[52px] sm:w-[52px] justify-center rounded-full border border-amber/35 bg-ink/95 shadow-[0_8px_28px_rgba(0,0,0,0.65),0_0_20px_rgba(245,184,65,0.16)] backdrop-blur-md transition-transform duration-200 hover:scale-105 hover:border-amber/70 focus-visible:outline-2 focus-visible:outline-signal"
      >
        <HardHatWorkerSvg size={44} />
        <span
          className="absolute -top-0.5 -right-0.5 flex h-3.5 w-3.5 items-center justify-center rounded-full border border-ink bg-signal"
          style={{ animation: open ? "none" : "sl-commit-pulse 2.6s ease-in-out infinite" }}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-bone" />
        </span>
      </button>
    </div>
  );
}
