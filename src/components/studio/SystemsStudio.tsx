"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Check, ShieldAlert, Layers, TrendingUp } from "lucide-react";
import {
  SA_SPECIALTIES,
  SERVICES,
  SLA,
} from "@/lib/data/studio-catalog";
import {
  AI_AGENT_PHASES,
  DEPLOYMENT_MODELS,
  FOUNDATION_LEAKS,
  FOUNDATION_STACK,
  HOW_I_WORK_STEPS,
  ROI_PROOF_ROWS,
  SWIPE_VERTICALS,
  type AgentPhase,
} from "@/lib/data/portfolio-builds";
import { CrystalArtifact3D } from "@/components/studio/CrystalArtifact3D";
import { GenerativeFieldCanvas } from "@/components/studio/GenerativeFieldCanvas";
import { TiltCard } from "@/components/studio/TiltCard";
import { BouncyFlatShapes } from "@/components/studio/BouncyFlatShapes";
import { SplitHeadline, ParallaxLayer } from "@/components/studio/MotionPrimitives";
import { WordLiftReveal, ElasticBounceHeading, CinematicMaskLine } from "@/components/studio/KineticTypography";
import {
  AtmosphericDissolveBridge,
  DepthOfFieldParallaxBridge,
  HoneycombHexLiftBridge,
  KineticLouvreBridge,
} from "@/components/transitions/SiloBridges";

type PhaseFilter = "all" | AgentPhase["id"];

export function SystemsStudio() {
  const [phaseFilter, setPhaseFilter] = useState<PhaseFilter>("all");

  const visiblePhases =
    phaseFilter === "all"
      ? AI_AGENT_PHASES
      : AI_AGENT_PHASES.filter((p) => p.id === phaseFilter);

  return (
    <>
      {/* ROOM 01: DARK — SYSTEMS MANIFESTO (Syne Display + SplitHeadline + Wireframe Prism) */}
      <section className="sl-texture-obsidian relative overflow-hidden pb-24 pt-20 sm:pb-32 sm:pt-28">
        <GenerativeFieldCanvas />
        <div className="relative z-10 mx-auto max-w-[1280px] px-[clamp(16px,4vw,48px)]">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="font-mono text-[11px] tracking-[0.18em] text-signal">
                BUSINESS AUTOMATION INFRASTRUCTURE · SOUTH AFRICA
              </span>
              <SplitHeadline
                as="h1"
                immediate
                text="Foundation first. Then 20 specialist AI agents."
                highlightWord="20"
                highlightClass="text-amber"
                className="mt-4 font-syne text-[clamp(36px,5.2vw,66px)] font-bold leading-[1.04] tracking-[-0.03em] text-bone"
              />
              <p className="mt-6 max-w-[54ch] font-sans text-[16.5px] leading-[1.75] text-bone-dim">
                Not chatbots — real revenue infrastructure wired into your existing phone, calendar, WhatsApp, and ZAR payment links. Built for South African businesses that work on WhatsApp, not email.
              </p>
              <div className="mt-9 flex flex-wrap gap-4">
                <Link
                  href="/start-a-build"
                  className="sl-submit inline-flex min-h-[48px] items-center gap-2 rounded-[2px] bg-signal px-7 py-3.5 font-mono text-[12px] font-semibold tracking-[0.12em] text-ink"
                >
                  BUILD YOUR ONE AGENT
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <a
                  href="#agents-20"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-[2px] border border-hairline-hover px-7 py-3.5 font-mono text-[12px] tracking-[0.12em] text-bone-bright transition-colors hover:border-bone hover:text-bone"
                >
                  EXPLORE ALL 20 AGENTS
                </a>
              </div>
            </div>
            <div className="lg:col-span-5">
              <CrystalArtifact3D />
            </div>
          </div>
        </div>
      </section>

      {/* TRANSITION 1: KINETIC LOUVRE BLADES (DARK -> WARM CHALK) */}
      <KineticLouvreBridge direction="dark-to-light" />

      {/* ROOM 02: WARM CHALK — FOUNDATION FIRST INFRASTRUCTURE & THE 5 LEAKS (Bricolage Grotesque) */}
      <section id="foundation-first" className="sl-texture-chalk relative overflow-hidden py-24 sm:py-32">
        <BouncyFlatShapes variant="chalk" />
        <div className="relative z-10 mx-auto max-w-[1260px] px-[clamp(16px,4vw,48px)]">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.18em] text-chalk-signal">
                <ShieldAlert className="h-3.5 w-3.5" />
                01 / FOUNDATION FIRST INFRASTRUCTURE
              </span>
              <h2 className="mt-3 font-bricolage text-[clamp(32px,4.4vw,54px)] font-bold leading-[1.06] tracking-[-0.03em] text-chalk-ink">
                <ElasticBounceHeading text="Fix the 5 leaks before adding a single agent." />
              </h2>
            </div>
            <p className="font-sans text-[15.5px] leading-[1.75] text-chalk-muted lg:col-span-5">
              Solves App Chaos — calendar in one app, quotes in WhatsApp, invoices in a book, reminders in your head. We audit and wire five core prerequisites first so everything talks.
            </p>
          </div>

          {/* 5 Revenue Leaks */}
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-5">
            {FOUNDATION_LEAKS.map((leak) => (
              <article
                key={leak.id}
                className="flex flex-col justify-between rounded-[6px] border border-chalk-hairline bg-chalk-surface/95 p-6 shadow-[0_10px_28px_rgba(17,16,14,0.06)]"
              >
                <div>
                  <span className="font-mono text-[10px] font-semibold tracking-[0.16em] text-chalk-signal">
                    {leak.code}
                  </span>
                  <h3 className="mt-2 font-bricolage text-[22px] font-bold text-chalk-ink">
                    {leak.title}
                  </h3>
                  <div className="mt-2 rounded-[3px] border border-chalk-signal/25 bg-chalk px-2.5 py-1 font-mono text-[11px] font-semibold text-chalk-signal">
                    {leak.stat}
                  </div>
                  <p className="mt-3 font-sans text-[13.5px] leading-[1.65] text-chalk-muted">
                    {leak.detail}
                  </p>
                </div>
              </article>
            ))}
          </div>

          {/* 5-Component Foundation Stack */}
          <div className="mt-12 rounded-[8px] border border-chalk-ink/15 bg-chalk-surface p-7 shadow-[0_16px_40px_rgba(17,16,14,0.07)] sm:p-9">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div>
                <span className="font-mono text-[10.5px] font-semibold tracking-[0.16em] text-chalk-signal">
                  THE PREREQUISITE STACK EVERY CLIENT GETS
                </span>
                <h3 className="mt-1 font-bricolage text-[26px] font-bold text-chalk-ink">
                  POPIA-compliant, WhatsApp-first, ZAR-native.
                </h3>
              </div>
              <span className="font-mono text-[11px] text-chalk-muted">5 CORE COMPONENTS</span>
            </div>
            <div className="mt-6 grid gap-4 md:grid-cols-5">
              {FOUNDATION_STACK.map((item) => (
                <div key={item.index} className="rounded-[4px] border border-chalk-hairline bg-chalk p-4">
                  <span className="font-mono text-[10.5px] font-semibold text-chalk-signal">{item.index}</span>
                  <div className="mt-1.5 font-bricolage text-[16px] font-bold text-chalk-ink">{item.name}</div>
                  <p className="mt-1.5 font-sans text-[13px] leading-[1.6] text-chalk-muted">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TRANSITION 2: 3D HONEYCOMB HEX-TILE LIFT (WARM CHALK -> DEEP OBSIDIAN) */}
      <HoneycombHexLiftBridge direction="light-to-dark" />

      {/* ROOM 03: DEEP DARK — ALL 20 AI AGENT AUTOMATIONS ACROSS 5 PHASES (Space Grotesk + Interactive Filter) */}
      <section id="agents-20" className="sl-texture-obsidian relative overflow-hidden py-24 sm:py-32">
        <ParallaxLayer speed={-18} className="pointer-events-none absolute -inset-y-16 inset-x-0 opacity-[0.12]">
          <Image src="/hero/bg-3.webp" alt="" fill loading="lazy" sizes="100vw" className="object-cover object-center" />
          <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/80 to-ink" />
        </ParallaxLayer>

        <div className="relative z-10 mx-auto max-w-[1280px] px-[clamp(16px,4vw,48px)]">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] text-amber">
                <Layers className="h-3.5 w-3.5" />
                02 / 20 AI AGENT AUTOMATIONS · FIRST LEAD TO FINAL PAYMENT
              </span>
              <SplitHeadline
                as="h2"
                text="Twenty specialist agents across five revenue phases."
                highlightWord="Twenty"
                highlightClass="text-signal"
                className="mt-3 font-space text-[clamp(30px,4.2vw,52px)] font-bold leading-[1.08] tracking-[-0.025em] text-bone"
              />
            </div>

            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter 20 AI Agents by phase">
              <button
                type="button"
                role="tab"
                aria-selected={phaseFilter === "all"}
                onClick={() => setPhaseFilter("all")}
                className={[
                  "min-h-[40px] rounded-full px-4 py-1.5 font-mono text-[10.5px] tracking-[0.12em] transition-colors",
                  phaseFilter === "all"
                    ? "bg-signal font-semibold text-ink"
                    : "border border-hairline bg-ink-raised text-bone-bright hover:border-amber",
                ].join(" ")}
              >
                ALL 20
              </button>
              {AI_AGENT_PHASES.map((ph) => {
                const active = phaseFilter === ph.id;
                return (
                  <button
                    key={ph.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setPhaseFilter(ph.id)}
                    className={[
                      "min-h-[40px] rounded-full px-4 py-1.5 font-mono text-[10.5px] tracking-[0.12em] transition-colors",
                      active
                        ? "bg-amber font-semibold text-ink"
                        : "border border-hairline bg-ink-raised text-bone-bright hover:border-amber",
                    ].join(" ")}
                  >
                    {ph.index} · {ph.title.toUpperCase()}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-12 space-y-8">
            {visiblePhases.map((phase) => (
              <div
                key={phase.id}
                className="rounded-[6px] border border-hairline bg-ink-raised/90 p-6 shadow-[0_20px_50px_rgba(0,0,0,0.45)] sm:p-8"
              >
                <div className="flex flex-col justify-between gap-3 border-b border-hairline pb-5 sm:flex-row sm:items-end">
                  <div>
                    <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.16em]">
                      <span style={{ color: phase.accent }}>PHASE {phase.index}</span>
                      <span className="text-grey">·</span>
                      <span className="text-bone-dim">{phase.range.toUpperCase()}</span>
                    </div>
                    <h3 className="mt-1.5 font-space text-[28px] font-bold text-bone">
                      {phase.title}
                    </h3>
                  </div>
                  <p className="rounded-[3px] border border-hairline bg-ink px-3.5 py-2 font-mono text-[11.5px] text-bone-bright">
                    {phase.outcome}
                  </p>
                </div>

                <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                  {phase.agents.map((ag) => (
                    <article
                      key={ag.number}
                      className="flex flex-col justify-between rounded-[4px] border border-hairline/90 bg-ink/85 p-4 transition-colors hover:border-amber/50"
                    >
                      <div>
                        <div className="flex items-center justify-between font-mono text-[10.5px]">
                          <span className="font-semibold" style={{ color: phase.accent }}>
                            #{String(ag.number).padStart(2, "0")}
                          </span>
                          <span className="h-2 w-2 rounded-full" style={{ backgroundColor: phase.accent }} />
                        </div>
                        <h4 className="mt-2 font-space text-[16px] font-bold leading-snug text-bone">
                          {ag.name}
                        </h4>
                        <p className="mt-2 font-sans text-[13px] leading-[1.6] text-bone-dim">
                          {ag.purpose}
                        </p>
                      </div>
                      <div className="mt-3 border-t border-hairline/60 pt-2.5 font-mono text-[10px] leading-snug text-grey">
                        Trigger: {ag.trigger}
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TRANSITION 3: DEPTH-OF-FIELD PARALLAX (DEEP OBSIDIAN -> WARM CHALK) */}
      <DepthOfFieldParallaxBridge direction="dark-to-light" />

      {/* ROOM 04: WARM CHALK — DEPLOYMENT PLAYBOOK (42 DOORS) & ROI PROOF TABLE (Cormorant Garamond) */}
      <section id="deployment-playbook" className="sl-texture-chalk py-24 sm:py-32">
        <div className="mx-auto max-w-[1260px] px-[clamp(16px,4vw,48px)]">
          <div className="max-w-[740px]">
            <span className="font-mono text-[11px] font-semibold tracking-[0.18em] text-chalk-signal">
              03 / DEPLOYMENT PLAYBOOK — 42 DOORS
            </span>
            <h2 className="mt-3 font-cormorant text-[clamp(36px,4.8vw,60px)] font-semibold italic leading-[1.04] text-chalk-ink">
              <WordLiftReveal text="Six South African pricing models across 42 mapped industries." highlightWord="42" />
            </h2>
            <p className="mt-4 font-sans text-[15.5px] leading-[1.75] text-chalk-muted">
              Structured in ZAR with township WhatsApp-only tiers, zero-risk Pay-Per-Recovery pilots, and multi-branch franchise licences.
            </p>
          </div>

          {/* 6 Monetization Models */}
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {DEPLOYMENT_MODELS.map((m) => (
              <div
                key={m.model}
                className={[
                  "rounded-[6px] border p-6 shadow-[0_12px_28px_rgba(17,16,14,0.06)]",
                  m.highlight
                    ? "border-chalk-signal/45 bg-chalk-surface"
                    : "border-chalk-hairline bg-chalk-surface/90",
                ].join(" ")}
              >
                <div className="font-cormorant text-[26px] font-semibold leading-tight text-chalk-ink">
                  {m.model}
                </div>
                <div className="mt-2 font-mono text-[12.5px] font-semibold text-chalk-signal">
                  {m.pricing}
                </div>
                <p className="mt-3 font-sans text-[14px] leading-[1.65] text-chalk-muted">
                  {m.bestFor}
                </p>
              </div>
            ))}
          </div>

          {/* High Swipe-Readiness Verticals */}
          <div className="mt-12 rounded-[8px] border border-chalk-hairline bg-chalk-surface p-6 sm:p-8">
            <h3 className="font-cormorant text-[28px] font-semibold text-chalk-ink">
              Highest-readiness South African industries
            </h3>
            <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {SWIPE_VERTICALS.map((v) => (
                <div key={v.industry} className="rounded-[4px] border border-chalk-hairline bg-chalk p-4">
                  <span className="font-mono text-[10px] font-semibold tracking-[0.14em] text-chalk-signal">
                    {v.tier}
                  </span>
                  <div className="mt-1 font-sans text-[15px] font-semibold text-chalk-ink">{v.industry}</div>
                  <div className="mt-1 font-mono text-[11.5px] font-semibold text-chalk-ink/85">{v.pricing}</div>
                  <p className="mt-2 font-sans text-[13px] leading-[1.6] text-chalk-muted">{v.why}</p>
                </div>
              ))}
            </div>
          </div>

          {/* ROI PROOF TABLE */}
          <div id="roi-proof" className="mt-14">
            <div className="flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.18em] text-chalk-signal">
              <TrendingUp className="h-4 w-4" />
              04 / PROOF: ROI YOU CAN SHOW ON YOUR PHONE
            </div>
            <h3 className="mt-2 font-cormorant text-[clamp(30px,3.8vw,46px)] font-semibold italic text-chalk-ink">
              Recovered revenue compared against monthly cost.
            </h3>
            <div className="mt-6 overflow-x-auto rounded-[6px] border border-chalk-hairline bg-chalk-surface shadow-[0_12px_30px_rgba(17,16,14,0.06)]">
              <table className="w-full min-w-[640px] border-collapse text-left text-[14px]">
                <thead>
                  <tr className="border-b border-chalk-hairline font-mono text-[11px] tracking-[0.14em] text-chalk-muted">
                    <th className="px-6 py-4 font-semibold">CLIENT TYPE</th>
                    <th className="px-6 py-4 font-semibold">LEAK</th>
                    <th className="px-6 py-4 font-semibold">RECOVERY</th>
                    <th className="px-6 py-4 font-semibold">NET MATH</th>
                  </tr>
                </thead>
                <tbody>
                  {ROI_PROOF_ROWS.map((row) => (
                    <tr key={row.clientType} className="border-b border-chalk-hairline/60 last:border-b-0">
                      <td className="px-6 py-4 font-semibold text-chalk-ink">{row.clientType}</td>
                      <td className="px-6 py-4 text-chalk-muted">{row.leak}</td>
                      <td className="px-6 py-4 font-medium text-chalk-ink">{row.recovery}</td>
                      <td className="px-6 py-4 font-mono text-[12.5px] font-semibold text-chalk-signal">{row.math}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* TRANSITION 4: ATMOSPHERIC DISSOLVE (WARM CHALK -> DEEP OBSIDIAN) */}
      <AtmosphericDissolveBridge direction="light-to-dark" />

      {/* ROOM 05: DEEP DARK — HOW I WORK WITH CLIENTS, BUILD TIERS & SPECIALTIES (Newsreader) */}
      <section className="sl-texture-obsidian border-b border-hairline py-24 sm:py-32">
        <div className="mx-auto max-w-[1260px] px-[clamp(16px,4vw,48px)]">
          {/* How I Work With Clients */}
          <div id="how-i-work">
            <span className="font-mono text-[11px] tracking-[0.18em] text-amber">
              05 / HOW I WORK WITH CLIENTS
            </span>
            <h2 className="mt-3 font-display text-[clamp(32px,4.4vw,54px)] font-normal leading-[1.06] tracking-[-0.02em] text-bone">
              <CinematicMaskLine lines={["You pay for recovered revenue,", "not shelfware."]} />
            </h2>
            <div className="mt-10 grid gap-4 md:grid-cols-5">
              {HOW_I_WORK_STEPS.map((st) => (
                <div
                  key={st.phase}
                  className="rounded-[6px] border border-hairline bg-ink-raised/90 p-5"
                >
                  <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-signal">
                    {st.phase}
                  </span>
                  <h3 className="mt-2 font-display text-[20px] font-normal text-bone">
                    {st.title}
                  </h3>
                  <p className="mt-2 font-sans text-[13.5px] leading-[1.65] text-bone-dim">
                    {st.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Transparent ZAR Build Scopes */}
          <div className="mt-20 border-t border-hairline pt-16">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <span className="font-mono text-[11px] tracking-[0.18em] text-signal">
                  06 / WEB, APP & PLATFORM BUILD SCOPES
                </span>
                <h2 className="mt-2 font-display text-[clamp(28px,3.8vw,44px)] font-normal text-bone">
                  Clear scope. Clear Rands. Fast delivery.
                </h2>
              </div>
              <Link href="/start-a-build" className="font-mono text-[11.5px] tracking-[0.12em] text-amber hover:underline">
                BUILD CUSTOM QUOTE →
              </Link>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {SERVICES.map((tier) => (
                <TiltCard
                  key={tier.name}
                  maxTilt={5}
                  className="flex h-full flex-col justify-between rounded-[6px] border border-hairline bg-ink-raised/92 p-7 shadow-[0_18px_40px_rgba(0,0,0,0.45)]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 font-mono text-[11px] tracking-[0.16em]">
                      <span className="text-amber">{tier.time}</span>
                      <span className="font-semibold text-bone">{tier.price}</span>
                    </div>
                    <h3 className="mt-3 font-display text-[28px] font-normal text-bone">
                      {tier.name}
                    </h3>
                    <p className="mt-2.5 font-sans text-[14.5px] leading-[1.7] text-bone-dim">
                      {tier.body}
                    </p>
                    <ul className="mt-5 space-y-2 border-t border-hairline pt-4">
                      {tier.items.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 font-sans text-[13.5px] text-bone-bright">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-signal" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="mt-6 pt-2">
                    <Link
                      href="/start-a-build"
                      className="inline-flex items-center gap-2 font-mono text-[11.5px] font-semibold tracking-[0.12em] text-bone transition-colors hover:text-signal"
                    >
                      START THIS BUILD
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>
                </TiltCard>
              ))}
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {SLA.map((s) => (
                <div key={s.what} className="rounded-[4px] border border-hairline/80 bg-ink-raised/65 p-5">
                  <div className="font-space text-[24px] font-bold text-bone">{s.time}</div>
                  <div className="mt-1 font-mono text-[11px] tracking-[0.14em] text-amber">{s.what.toUpperCase()}</div>
                  <p className="mt-2 font-sans text-[13px] leading-[1.6] text-bone-dim">{s.note}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Dedicated SA Service Rooms */}
          <div className="mt-16 border-t border-hairline pt-12">
            <span className="font-mono text-[11px] tracking-[0.18em] text-grey">
              DEDICATED SERVICE ROOMS
            </span>
            <div className="mt-5 grid gap-5 md:grid-cols-3">
              {SA_SPECIALTIES.map((sp) => (
                <Link
                  key={sp.href}
                  href={sp.href}
                  className="group flex flex-col justify-between rounded-[6px] border border-hairline bg-ink-raised/85 p-6 transition-colors hover:border-amber/60"
                >
                  <div>
                    <span className="font-mono text-[10px] tracking-[0.16em] text-amber">{sp.eyebrow}</span>
                    <h3 className="mt-2 font-display text-[22px] text-bone">{sp.title}</h3>
                    <p className="mt-2 font-sans text-[14px] leading-[1.65] text-bone-dim">{sp.summary}</p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold tracking-[0.12em] text-bone group-hover:text-signal">
                    EXPLORE SERVICE
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
