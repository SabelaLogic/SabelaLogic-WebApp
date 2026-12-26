"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { CLIENT_BUILDS } from "@/lib/data/clients";
import { FILTERS, PROJECTS, TONE } from "@/lib/data/projects";
import type { ProjectStatus } from "@/lib/types";
import { AccentText } from "./AccentText";
import { LiveDot } from "./LiveDot";

function isExternal(href: string) {
  return href.startsWith("http");
}

export function WorkSection() {
  const [activeClientId, setActiveClientId] = useState(CLIENT_BUILDS[0].id);
  const [clientsVisible, setClientsVisible] = useState(false);
  const [clientsSettled, setClientsSettled] = useState(false);
  const [rosterOpen, setRosterOpen] = useState(false);
  const [filter, setFilter] = useState<ProjectStatus | "ALL">("ALL");
  const clientsGridRef = useRef<HTMLDivElement | null>(null);

  const activeClient = useMemo(
    () => CLIENT_BUILDS.find((c) => c.id === activeClientId) ?? CLIENT_BUILDS[0],
    [activeClientId],
  );

  const flagship = useMemo(() => PROJECTS.filter((p) => p.flag), []);
  const roster = useMemo(
    () => PROJECTS.filter((p) => filter === "ALL" || p.status === filter),
    [filter],
  );

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      setClientsVisible(true);
      setClientsSettled(true);
      return;
    }
    const el = clientsGridRef.current;
    if (!el) return;
    let settleTimer = 0;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setClientsVisible(true);
          settleTimer = window.setTimeout(() => setClientsSettled(true), 1100);
          io.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      window.clearTimeout(settleTimer);
    };
  }, []);

  const handleCardMove = (e: React.PointerEvent<HTMLElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const nx = (x / rect.width - 0.5) * 2;
    const ny = (y / rect.height - 0.5) * 2;
    el.style.setProperty("--mx", `${x.toFixed(1)}px`);
    el.style.setProperty("--my", `${y.toFixed(1)}px`);
    el.style.setProperty("--rx", `${(-ny * 5).toFixed(2)}deg`);
    el.style.setProperty("--ry", `${(nx * 5).toFixed(2)}deg`);
  };

  const handleCardLeave = (e: React.PointerEvent<HTMLElement>) => {
    const el = e.currentTarget;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  };

  return (
    <section
      id="work"
      className="relative overflow-hidden border-b border-hairline px-[clamp(16px,4vw,48px)] py-[clamp(56px,7vw,96px)]"
      style={{ backgroundColor: "rgba(8,9,10,0.45)" }}
    >
      <div className="work-floor-bg" aria-hidden="true" />
      <div className="relative z-10 mx-auto max-w-[1180px]">
        {/* Section Header */}
        <div className="mb-9 flex flex-wrap items-end justify-between gap-5">
          <div>
            <div className="mb-3.5 flex items-center gap-2 text-[11px] tracking-[0.22em] text-signal">
              <LiveDot />
              01 / LIVE SHOWROOM
            </div>
            <h2 className="m-0 font-display text-[clamp(30px,4.4vw,54px)] leading-[1.03] font-extrabold tracking-[-0.025em]">
              <AccentText text="Built for real businesses." />
            </h2>
          </div>
          <p className="m-0 max-w-[40ch] text-[13px] leading-[1.7] text-grey">
            Select a client build below to inspect it across desktop and mobile,
            or open the live site directly.
          </p>
        </div>

        {/* Client Selector Pills */}
        <div
          role="tablist"
          aria-label="Client showroom selector"
          className="mb-6 flex flex-wrap items-center gap-2.5"
        >
          {CLIENT_BUILDS.map((c) => {
            const active = c.id === activeClient.id;
            return (
              <button
                key={c.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveClientId(c.id)}
                className={
                  "flex cursor-pointer items-center gap-2.5 rounded-full border px-4 py-2 text-[11.5px] tracking-[0.06em] transition-all duration-200 " +
                  (active
                    ? "bg-ink-raised font-bold text-bone"
                    : "border-hairline bg-ink/70 text-grey hover:border-hairline-hover hover:text-bone")
                }
                style={
                  active
                    ? {
                        borderColor: c.accentSoft,
                        boxShadow: `0 0 24px -6px ${c.accentSoft}66`,
                      }
                    : undefined
                }
              >
                <span
                  className="h-2 w-2 rounded-full transition-transform duration-200"
                  style={{
                    backgroundColor: c.accentSoft,
                    transform: active ? "scale(1.2)" : "scale(0.95)",
                    boxShadow: active ? `0 0 10px ${c.accentSoft}` : "none",
                  }}
                />
                {c.name}
              </button>
            );
          })}
        </div>

        {/* Interactive Dual-Device Showroom Stage (Laptop + Overlapping Phone) */}
        <div
          className="relative mb-16 overflow-hidden rounded-[4px] border border-hairline bg-ink-raised/95 p-[clamp(18px,3vw,36px)] transition-colors duration-500"
          style={{
            borderColor: `${activeClient.accentSoft}38`,
            boxShadow: "rgba(0,0,0,0.6) 0 24px 60px -18px",
          }}
        >
          {/* Ambient Spotlight shifting to active client's brand accent */}
          <div
            className="pointer-events-none absolute inset-0 transition-all duration-700"
            style={{
              background: `radial-gradient(ellipse 62% 72% at 32% 45%, ${activeClient.accent}36 0%, ${activeClient.accentSoft}14 38%, transparent 74%)`,
            }}
          />

          <div className="relative z-10 grid items-center gap-8 lg:grid-cols-[1.28fr_0.92fr]">
            {/* Dual-Device 3D Morph Stage */}
            <div className="sl-showroom-stage relative pb-6 pr-4 sm:pb-8 sm:pr-8">
              {/* Sleek Laptop Frame */}
              <div
                key={`desktop-${activeClient.id}`}
                className="sl-morph-desktop relative overflow-hidden rounded-[8px] border border-[#2d2b2a] bg-[#0b0b0a]"
                style={{
                  boxShadow: `0 26px 56px -14px rgba(0,0,0,0.85), 0 0 40px -16px ${activeClient.accentSoft}44`,
                }}
              >
                {/* Browser Chrome Bar */}
                <div className="flex items-center justify-between border-b border-[#22201f] bg-[#121110] px-3.5 py-2">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-[#3a3634]" />
                    <span className="h-2 w-2 rounded-full bg-[#3a3634]" />
                    <span className="h-2 w-2 rounded-full bg-[#3a3634]" />
                  </div>
                  <span className="truncate rounded-full border border-[#242220] bg-ink px-3 py-0.5 text-[10px] tracking-[0.06em] text-grey">
                    {activeClient.urlLabel}
                  </span>
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: activeClient.accentSoft }}
                  />
                </div>
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-ink">
                  <Image
                    src={activeClient.desktopImage}
                    alt={`${activeClient.name} live desktop website`}
                    fill
                    sizes="(min-width: 1024px) 680px, 100vw"
                    className="object-cover object-top"
                  />
                </div>
              </div>

              {/* Overlapping Mobile Phone Frame */}
              <div
                key={`mobile-${activeClient.id}`}
                className="sl-morph-mobile absolute right-0 bottom-0 z-20 w-[30%] max-w-[172px] min-w-[108px] overflow-hidden rounded-[18px] border-[2px] border-[#33302e] bg-[#0a0a09] p-1.5"
                style={{
                  boxShadow: `0 22px 46px -8px rgba(0,0,0,0.92), 0 0 28px -10px ${activeClient.accentSoft}55`,
                }}
              >
                <div className="mx-auto mb-1.5 h-1 w-9 rounded-full bg-[#2a2826]" />
                <div className="relative aspect-[9/19.2] w-full overflow-hidden rounded-[12px] bg-ink">
                  <Image
                    src={activeClient.mobileImage}
                    alt={`${activeClient.name} live mobile website`}
                    fill
                    sizes="180px"
                    className="object-cover object-top"
                  />
                </div>
              </div>
            </div>

            {/* Client Spotlight Details */}
            <div className="flex flex-col gap-5">
              <div className="flex flex-wrap items-center gap-2.5">
                <span
                  className="rounded-full border px-3 py-1 text-[10px] font-bold tracking-[0.14em]"
                  style={{
                    color: activeClient.accentSoft,
                    borderColor: `${activeClient.accentSoft}66`,
                    backgroundColor: `${activeClient.accent}26`,
                  }}
                >
                  LIVE CLIENT BUILD
                </span>
                <span className="text-[11px] tracking-[0.08em] text-grey">
                  {activeClient.location}
                </span>
              </div>

              <div>
                <div className="mb-1.5 text-[11px] tracking-[0.14em] text-grey">
                  {activeClient.industry.toUpperCase()}
                </div>
                <h3 className="m-0 font-display text-[clamp(26px,3vw,36px)] leading-[1.08] font-extrabold tracking-[-0.02em] text-bone">
                  {activeClient.name}
                </h3>
              </div>

              <p
                className="m-0 text-[13.5px] leading-[1.74] text-bone-dim"
                style={{ textWrap: "pretty" }}
              >
                {activeClient.summary}
              </p>

              <div className="flex flex-wrap gap-2">
                {activeClient.highlights.map((h) => (
                  <span
                    key={h}
                    className="rounded-[2px] border border-hairline bg-ink/85 px-2.5 py-1.5 text-[11px] text-bone-bright"
                  >
                    {h}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <a
                  href={activeClient.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-[2px] px-5 py-3 text-[12px] font-bold tracking-[0.08em] text-ink transition-transform duration-150 hover:-translate-y-0.5"
                  style={{
                    backgroundColor: activeClient.accentSoft,
                    boxShadow: `0 10px 26px -10px ${activeClient.accentSoft}88`,
                  }}
                >
                  VISIT LIVE SITE ↗
                </a>
                <Link
                  href="/start-a-build"
                  className="text-[11.5px] tracking-[0.08em] text-grey transition-colors hover:text-bone"
                >
                  BUILD SOMETHING LIKE THIS →
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Dedicated "Previous Clients" 4-Card Showcase Grid */}
        <div className="mb-16">
          <div className="mb-6 flex flex-wrap items-baseline justify-between gap-3">
            <div>
              <div className="mb-2 text-[10.5px] tracking-[0.2em] text-signal">
                PREVIOUS CLIENTS
              </div>
              <h3 className="m-0 font-display text-[clamp(22px,2.8vw,32px)] leading-[1.1] font-bold tracking-[-0.02em] text-bone">
                Recent client launches across South Africa.
              </h3>
            </div>
            <span className="text-[11px] tracking-[0.08em] text-grey">
              Click any site to inspect live
            </span>
          </div>

          <div
            ref={clientsGridRef}
            className="sl-dof-stage grid grid-cols-1 gap-4 sm:grid-cols-2"
          >
            {CLIENT_BUILDS.map((c, idx) => {
              const dir = idx % 2 === 0 ? "down" : "up";
              return (
                <article
                  key={c.id}
                  data-dir={dir}
                  data-entered={clientsVisible ? "true" : "false"}
                  data-settled={clientsSettled ? "true" : "false"}
                  onPointerMove={handleCardMove}
                  onPointerLeave={handleCardLeave}
                  className="sl-client-card sl-tilt-glow group flex flex-col overflow-hidden rounded-[3px] border border-hairline bg-ink-raised"
                  style={{
                    transitionDelay: clientsSettled ? "0ms" : `${idx * 100}ms`,
                    borderTopWidth: "2px",
                    borderTopColor: c.accentSoft,
                    ["--card-accent" as string]: c.accentSoft,
                  }}
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-hairline bg-ink">
                    <Image
                      src={c.desktopImage}
                      alt={`${c.name} live website preview`}
                      fill
                      sizes="(min-width: 768px) 560px, 100vw"
                      className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="relative z-10 flex grow flex-col gap-3 p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="m-0 text-[15.5px] font-bold tracking-[-0.01em] text-bone">
                        {c.name}
                      </h4>
                      <span
                        className="rounded-[2px] border px-2.5 py-0.5 text-[9.5px] font-medium tracking-[0.12em]"
                        style={{
                          color: c.accentSoft,
                          borderColor: `${c.accentSoft}55`,
                        }}
                      >
                        {c.industry}
                      </span>
                    </div>
                    <p
                      className="m-0 text-[12.5px] leading-[1.68] text-bone-dim"
                      style={{ textWrap: "pretty" }}
                    >
                      {c.oneLiner}
                    </p>
                    <div className="mt-auto flex items-center justify-between gap-3 border-t border-hairline-soft pt-3">
                      <a
                        href={c.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold tracking-[0.08em] transition-opacity hover:opacity-85"
                        style={{ color: c.accentSoft }}
                      >
                        {c.urlLabel} ↗
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setActiveClientId(c.id);
                          document
                            .getElementById("work")
                            ?.scrollIntoView({ behavior: "smooth", block: "start" });
                        }}
                        className="cursor-pointer border-0 bg-transparent p-0 text-[10.5px] tracking-[0.1em] text-grey transition-colors hover:text-bone"
                      >
                        PREVIEW IN STAGE ↑
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Flagship Platforms */}
        <div className="mb-10">
          <div className="mb-5 text-[10.5px] tracking-[0.2em] text-grey">
            FLAGSHIP PLATFORMS &amp; VENTURES
          </div>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(310px,1fr))] gap-4">
            {flagship.map((p) => (
              <div
                key={p.name}
                onPointerMove={handleCardMove}
                onPointerLeave={handleCardLeave}
                className="sl-build-card sl-tilt-glow flex flex-col border border-hairline bg-ink-raised transition-transform duration-200"
                style={{
                  transform: "perspective(900px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg))",
                  ["--card-accent" as string]: "#e04a3a",
                }}
              >
                <div className="relative h-[180px] overflow-hidden border-b border-hairline bg-ink">
                  {p.image ? (
                    <Image src={p.image} alt={p.name} fill className="object-cover object-top" />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center px-4 text-center text-[11px] tracking-[0.08em] text-grey-dark">
                      {p.slotHint}
                    </div>
                  )}
                </div>
                <div className="relative z-10 flex grow flex-col gap-3 px-5 py-5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[15px] font-bold tracking-[-0.01em]">{p.name}</span>
                    <span
                      className="whitespace-nowrap rounded-[2px] border px-[9px] py-1 text-[9.5px] tracking-[0.14em]"
                      style={{ color: TONE[p.status], borderColor: TONE[p.status] }}
                    >
                      {p.status}
                    </span>
                  </div>
                  <div className="text-[11px] tracking-[0.1em] text-signal">{p.kind}</div>
                  <p className="m-0 text-[12.5px] leading-[1.68] text-bone-dim" style={{ textWrap: "pretty" }}>
                    {p.summary}
                  </p>
                  <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-hairline-soft pt-3">
                    {p.href && (
                      <a
                        href={p.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-[11.5px] tracking-[0.08em] text-signal hover:text-signal-hover"
                      >
                        OPEN LIVE BUILD ↗
                      </a>
                    )}
                    {p.href2 &&
                      (isExternal(p.href2) ? (
                        <a
                          href={p.href2}
                          className="flex items-center gap-1.5 text-[11.5px] tracking-[0.08em] text-grey hover:text-bone"
                        >
                          {p.href2Label} →
                        </a>
                      ) : (
                        <Link
                          href={p.href2}
                          className="flex items-center gap-1.5 text-[11.5px] tracking-[0.08em] text-grey hover:text-bone"
                        >
                          {p.href2Label} →
                        </Link>
                      ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Compact Expandable Full Roster (keeps showroom uncluttered) */}
        <div className="border border-hairline bg-ink-raised/70">
          <button
            type="button"
            onClick={() => setRosterOpen((v) => !v)}
            aria-expanded={rosterOpen}
            className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-[#121010]"
          >
            <div className="flex items-center gap-3">
              <span className="text-[11px] font-bold tracking-[0.18em] text-bone">
                FULL PROJECT ARCHIVE
              </span>
              <span className="text-[11px] text-grey">
                {PROJECTS.length} additional systems &amp; R&amp;D builds
              </span>
            </div>
            <span className="text-[11px] tracking-[0.14em] text-signal">
              {rosterOpen ? "HIDE ARCHIVE −" : "VIEW ARCHIVE +"}
            </span>
          </button>

          {rosterOpen && (
            <div className="border-t border-hairline p-5">
              <div className="mb-4 flex flex-wrap items-center gap-2">
                {FILTERS.map((f) => {
                  const active = filter === f;
                  return (
                    <button
                      key={f}
                      type="button"
                      onClick={() => setFilter(f)}
                      className={
                        "cursor-pointer rounded-[2px] border px-3 py-1.5 text-[10.5px] tracking-[0.12em] transition-all duration-150 " +
                        (active
                          ? "border-signal bg-signal font-bold text-ink"
                          : "border-[#2b2827] bg-transparent text-grey hover:text-bone")
                      }
                    >
                      {f}
                    </button>
                  );
                })}
              </div>

              <div className="border border-hairline">
                {roster.map((p) => (
                  <div
                    key={p.name}
                    className="flex flex-wrap items-start gap-x-[22px] gap-y-2.5 border-b border-hairline-soft p-4 transition-colors last:border-b-0 hover:bg-[#100f0e]"
                  >
                    <div className="flex min-w-0 flex-[1_1_210px] flex-col gap-1.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-[13.5px] font-bold tracking-[-0.01em]">{p.name}</span>
                        <span
                          className="whitespace-nowrap rounded-[2px] border px-2 py-0.5 text-[9.5px] tracking-[0.13em]"
                          style={{ color: TONE[p.status], borderColor: TONE[p.status] }}
                        >
                          {p.status}
                        </span>
                      </div>
                      {p.href && (
                        <a
                          href={p.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[10.5px] break-words text-signal"
                        >
                          {p.hrefLabel} ↗
                        </a>
                      )}
                    </div>
                    <span
                      className="min-w-0 flex-[2_1_320px] text-[12.5px] leading-[1.68] text-bone-dim"
                      style={{ textWrap: "pretty" }}
                    >
                      {p.summary}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
