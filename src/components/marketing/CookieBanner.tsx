"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "sl-cookie-consent";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      try {
        // The private admin subdomain is a sign-in tool, not a public page.
        if (window.location.hostname === "admin.sabelalogic.co.za") return;
        if (!window.localStorage.getItem(STORAGE_KEY)) {
          setVisible(true);
          requestAnimationFrame(() => setEntered(true));
        }
      } catch {
        // localStorage unavailable — skip the banner rather than break the page
      }
    });
    return () => cancelAnimationFrame(id);
  }, []);

  const dismiss = (value: "accepted" | "declined") => {
    setEntered(false);
    try {
      window.localStorage.setItem(STORAGE_KEY, value);
    } catch {
      // ignore
    }
    setTimeout(() => setVisible(false), 200);
  };

  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label="Cookie notice"
      className="fixed bottom-3 left-[62px] right-[74px] z-[55] flex items-center justify-between gap-2 rounded-full border border-hairline bg-ink-raised/94 px-3 py-1.5 font-mono backdrop-blur-[14px] transition-all duration-300 ease-out sm:bottom-3.5 sm:left-[68px] sm:right-auto sm:max-w-[350px] sm:gap-3 sm:px-3.5 sm:py-2"
      style={{
        boxShadow: "rgba(0,0,0,0.6) 0 8px 24px 2px",
        opacity: entered ? 1 : 0,
        transform: entered ? "translateY(0)" : "translateY(14px)",
      }}
    >
      <p className="m-0 text-[10.5px] leading-[1.35] text-bone-dim">
        <span className="sm:hidden">Basic analytics</span><span className="hidden sm:inline">Basic analytics only — nothing sold.</span>
      </p>
      <div className="flex shrink-0 items-center gap-1.5">
        <button
          type="button"
          onClick={() => dismiss("declined")}
          className="cursor-pointer rounded-full border border-hairline px-2.5 py-1 text-[10px] tracking-[0.06em] text-grey transition-colors hover:border-hairline-hover hover:text-bone"
        >
          NO
        </button>
        <button
          type="button"
          onClick={() => dismiss("accepted")}
          className="cursor-pointer rounded-full border border-signal bg-signal/15 px-2.5 py-1 text-[10px] font-bold tracking-[0.06em] text-signal transition-colors hover:bg-signal hover:text-ink"
        >
          OK
        </button>
      </div>
    </div>
  );
}
