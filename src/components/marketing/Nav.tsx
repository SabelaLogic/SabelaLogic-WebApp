"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const PRIMARY_TABS = [
  { href: "/", label: "STUDIO" },
  { href: "/work", label: "WORK" },
  { href: "/systems", label: "SYSTEMS" },
  { href: "/start-a-build", label: "BUILD LAB" },
  { href: "/portal", label: "PORTAL" },
];

const SECONDARY_MOBILE_LINKS = [
  { href: "/workshop", label: "FREE TOOLS" },
  { href: "/blog", label: "JOURNAL" },
  { href: "/team", label: "TEAM" },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(href + "/");
  };

  return (
    <header className="sticky top-0 z-50 border-b border-hairline/90 bg-ink/88 backdrop-blur-[16px]">
      <div className="mx-auto flex h-[62px] max-w-[1360px] items-center justify-between gap-6 px-[clamp(16px,4vw,48px)]">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-[11px] text-bone"
          onClick={() => setOpen(false)}
        >
          <Image
            src="/brand/monogram-sm.webp"
            alt="Sabela Logic"
            width={18}
            height={28}
            className="sl-logo-swivel block h-7 w-auto"
          />
          <span className="text-[13.5px] font-semibold tracking-[0.17em]">
            SABELA<span className="text-signal">.</span>LOGIC
          </span>
        </Link>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-1 rounded-full border border-hairline/80 bg-ink-raised/80 p-1 font-mono text-[11px] tracking-[0.12em] md:flex"
        >
          {PRIMARY_TABS.map((tab) => {
            const active = isActive(tab.href);
            return (
              <Link
                key={tab.href}
                href={tab.href}
                aria-current={active ? "page" : undefined}
                className={[
                  "rounded-full px-4 py-1.5 transition-colors duration-200",
                  active ? "bg-bone font-semibold text-ink" : "text-bone-dim hover:text-bone",
                ].join(" ")}
              >
                {tab.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 font-mono text-[11px] tracking-[0.1em] md:flex">
          <Link href="/login" className="sl-signin flex items-center gap-2 rounded-[2px] px-3.5 py-2">
            <span className="sl-signin-dot" />
            SIGN IN
          </Link>
          <Link
            href="/start-a-build"
            className="sl-submit flex items-center gap-2 rounded-[2px] bg-signal px-4 py-2 font-semibold text-ink"
          >
            START A BUILD
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav-panel"
          aria-label={open ? "Close menu" : "Open menu"}
          className="flex h-11 w-11 flex-col items-center justify-center gap-[5px] rounded-[2px] border border-hairline md:hidden"
        >
          <span
            className="h-px w-[18px] bg-bone transition-transform duration-200"
            style={open ? { transform: "translateY(3px) rotate(45deg)" } : undefined}
          />
          <span
            className="h-px w-[18px] bg-bone transition-opacity duration-200"
            style={open ? { opacity: 0 } : undefined}
          />
          <span
            className="h-px w-[18px] bg-bone transition-transform duration-200"
            style={open ? { transform: "translateY(-3px) rotate(-45deg)" } : undefined}
          />
        </button>
      </div>

      <nav
        id="mobile-nav-panel"
        aria-label="Mobile"
        inert={!open}
        className="sl-drawer grid border-b border-hairline bg-ink md:hidden"
        style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
      >
        <div className="overflow-hidden">
          <div className="flex flex-col gap-1 px-[clamp(16px,4vw,48px)] py-4 font-mono text-[13px] tracking-[0.09em]">
            {PRIMARY_TABS.map((tab) => {
              const active = isActive(tab.href);
              return (
                <Link
                  key={tab.href}
                  href={tab.href}
                  onClick={() => setOpen(false)}
                  className={[
                    "flex items-center justify-between border-b border-hairline-soft py-3.5",
                    active ? "font-semibold text-bone" : "text-bone-dim",
                  ].join(" ")}
                >
                  <span>{tab.label}</span>
                  {active && <span className="h-1.5 w-1.5 rounded-full bg-signal" />}
                </Link>
              );
            })}
            <div className="mt-2 flex flex-wrap gap-4 py-2 text-[11px] text-grey">
              {SECONDARY_MOBILE_LINKS.map((lk) => (
                <Link key={lk.href} href={lk.href} onClick={() => setOpen(false)} className="py-1 hover:text-bone">
                  {lk.label}
                </Link>
              ))}
            </div>
            <Link
              href="/login"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2 border-t border-hairline-soft py-3.5 text-bone-dim"
            >
              <span className="sl-signin-dot" />
              SIGN IN
            </Link>
            <Link
              href="/start-a-build"
              onClick={() => setOpen(false)}
              className="mt-2 flex items-center justify-center rounded-[2px] bg-signal px-4 py-3.5 font-bold text-ink"
            >
              START A BUILD
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
}
