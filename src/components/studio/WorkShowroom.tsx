"use client";

import Image from "next/image";
import { BuildMediaFrame } from "@/components/studio/BuildMediaFrame";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";
import { ArrowRight, ArrowUpRight, CheckCircle2, Lock, PlayCircle, Workflow } from "lucide-react";
import {
  FLAGSHIP_OUTCOMES,
  SHOWROOM_CLIENTS,
  type WorkCategory,
} from "@/lib/data/studio-catalog";
import { FILTERS, PROJECTS, TONE } from "@/lib/data/projects";
import {
  BRANDED_GAMES,
  HARVEY_ROAD_BUILD,
  JOURNEY_VISUALIZER_SHOWCASE,
  LECTURE_VIDEO_SYSTEM,
} from "@/lib/data/portfolio-builds";
import type { ProjectStatus } from "@/lib/types";
import { TiltCard } from "@/components/studio/TiltCard";
import { DeviceMockupStage } from "@/components/studio/DeviceMockupStage";
import {
  MagneticLettersHeading,
  KineticMaskHeading,
  ScrambleDecodeHeading,
  OutlineToFillHeading,
  ParallaxLayer,
} from "@/components/studio/MotionPrimitives";
import dynamic from "next/dynamic";
import { ImageWarpFrame } from "@/components/studio/SiloEffects";
const PhysicsChipsStage = dynamic(() => import("@/components/studio/SiloEffects").then((m) => m.PhysicsChipsStage), { ssr: false });
const NocturneForestCanvas = dynamic(() => import("@/components/studio/LuminousDepthStage").then((m) => m.NocturneForestCanvas), { ssr: false });
const WeightlessDriftLayer = dynamic(() => import("@/components/studio/LuminousDepthStage").then((m) => m.WeightlessDriftLayer), { ssr: false });
const InteractiveDriveArena = dynamic(() => import("@/components/studio/InteractiveDriveArena").then((m) => m.InteractiveDriveArena), { ssr: false });
import {
  AtmosphericDissolveBridge,
  DepthOfFieldParallaxBridge,
  HoneycombHexLiftBridge,
} from "@/components/transitions/SiloBridges";
import { ScrollDriftField } from "@/components/studio/ScrollDriftField";
import { DeferredMount } from "@/components/studio/DeferredMount";

const CATEGORIES: WorkCategory[] = ["All", "Finance", "Beauty & Salon", "IT & Retail"];

export function WorkShowroom() {
  const [activeCategory, setActiveCategory] = useState<WorkCategory>("All");
  const [archiveFilter, setArchiveFilter] = useState<ProjectStatus | "ALL">("ALL");

  const filteredClients =
    activeCategory === "All"
      ? SHOWROOM_CLIENTS
      : SHOWROOM_CLIENTS.filter((c) => c.category === activeCategory);

  // Exclude projects already shown in the Flagship Systems section to avoid duplication
  const archiveProjects = PROJECTS.filter(
    (p) => !["AutoShow Dealer OS", "Redeemed & Rising Awards", "Sabela Estates"].includes(p.name),
  );
  const visibleArchive =
    archiveFilter === "ALL"
      ? archiveProjects
      : archiveProjects.filter((p) => p.status === archiveFilter);

  return (
    <>
      {/* SILO 01: DARK — WORK HERO & SWIPER COVERFLOW (Instrument Serif + MagneticLettersHeading + Cobalt/Amber) */}
      <section className="sl-texture-obsidian relative overflow-hidden pb-20 pt-16 sm:pb-28 sm:pt-24">
        <ParallaxLayer speed={-20} className="pointer-events-none absolute -inset-y-16 inset-x-0 opacity-[0.14]">
          <picture>
            <source media="(max-width: 640px)" srcSet="/hero/bg-3-mobile.avif" type="image/avif" />
            <source media="(max-width: 640px)" srcSet="/hero/bg-3-mobile.webp" type="image/webp" />
            <img src="/hero/bg-3.webp" alt="" fetchPriority="high" decoding="async" className="absolute inset-0 h-full w-full object-cover object-center" />
          </picture>
          <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/70 to-ink" />
        </ParallaxLayer>
        <ParallaxLayer
          speed={26}
          className="pointer-events-none absolute right-6 top-10 select-none font-instrument text-[180px] italic leading-none text-blue/[0.06] sm:text-[260px]"
        >
          <span aria-hidden="true">01</span>
        </ParallaxLayer>

        <div className="relative z-10 mx-auto max-w-[1320px] px-[clamp(16px,4vw,48px)]">
          <div className="max-w-[780px]">
            <span className="inline-flex items-center gap-2 rounded-full border border-blue/35 bg-ink/70 px-3.5 py-1 font-mono text-[10.5px] tracking-[0.18em] text-blue">
              <span className="h-1.5 w-1.5 rounded-full bg-blue" />
              CLIENT SHOWROOM · LIVE PRODUCTION BUILDS
            </span>
            <MagneticLettersHeading
              as="h1"
              immediate
              text="Real businesses. Live systems."
              highlightWord="Live"
              highlightClass="italic text-blue"
              className="mt-4 font-instrument text-[clamp(48px,6.4vw,88px)] font-normal leading-[0.98] tracking-[-0.02em] text-bone"
            />
            <p className="mt-5 max-w-[54ch] font-display text-[17.5px] italic leading-[1.7] text-bone-bright/85">
              Swipe through live South African client sites, automotive intake pipelines, agency operations tools, and our full engineering roster.
            </p>
          </div>

          <div className="mt-14">
            <Swiper
              modules={[EffectCoverflow, Pagination, Autoplay]}
              effect="coverflow"
              grabCursor
              centeredSlides
              slidesPerView="auto"
              loop
              autoplay={{ delay: 4800, disableOnInteraction: true }}
              coverflowEffect={{
                rotate: 18,
                stretch: 0,
                depth: 140,
                modifier: 1.05,
                slideShadows: true,
              }}
              pagination={{ clickable: true }}
              className="sl-swiper-coverflow"
            >
              {SHOWROOM_CLIENTS.map((client) => (
                <SwiperSlide key={client.id} className="!w-[88vw] max-w-[580px]">
                  <div className="group overflow-hidden rounded-[6px] border border-hairline-hover/80 bg-ink-raised shadow-[0_28px_70px_rgba(0,0,0,0.75)]">
                    <DeviceMockupStage
                      desktopImage={client.desktopImage}
                      mobileImage={client.mobileImage}
                      alt={client.name}
                      accent={client.accent}
                      theme="dark"
                    />
                    <div className="border-t border-hairline p-6 sm:p-7">
                      <div className="flex items-center justify-between gap-3 font-mono text-[10.5px] tracking-[0.15em] text-grey">
                        <span>{client.industry.toUpperCase()}</span>
                        <span>{client.location}</span>
                      </div>
                      <h2 className="mt-2.5 font-cormorant text-[30px] font-semibold text-bone">
                        {client.name}
                      </h2>
                      <p className="mt-2 font-sans text-[14.5px] leading-[1.65] text-bone-dim">
                        {client.oneLiner}
                      </p>
                      <div className="mt-5 flex items-center justify-between border-t border-hairline pt-4">
                        <span className="font-mono text-[11px] text-amber">{client.urlLabel}</span>
                        <a
                          href={client.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold tracking-[0.12em] text-bone transition-colors hover:text-signal"
                        >
                          OPEN LIVE SITE
                          <ArrowUpRight className="h-4 w-4" />
                        </a>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </section>

      {/* TRANSITION 1: DEPTH-OF-FIELD PARALLAX (DARK -> WARM CHALK) */}
      <div className="sl-defer-section"><DepthOfFieldParallaxBridge direction="dark-to-light" /></div>

      {/* SILO 02: WARM CHALK — FILTERABLE LIVE CLIENT ARCHIVE (Bricolage Grotesque + KineticMaskHeading + Deep Crimson) */}
      <section className="sl-defer-section sl-texture-chalk relative overflow-hidden py-24 sm:py-32">
        <ParallaxLayer speed={-18} className="pointer-events-none absolute -inset-y-14 inset-x-0 opacity-[0.06]">
          <div className="h-full w-full bg-[radial-gradient(#c23627_1px,transparent_1px)] [background-size:28px_28px]" />
        </ParallaxLayer>
        <ParallaxLayer
          speed={24}
          className="pointer-events-none absolute -right-4 top-6 select-none font-bricolage text-[170px] font-bold leading-none text-chalk-signal/[0.055] sm:text-[240px]"
        >
          <span aria-hidden="true">02</span>
        </ParallaxLayer>
        <div className="relative z-10 mx-auto max-w-[1260px] px-[clamp(16px,4vw,48px)]">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <div className="flex items-center gap-3 font-mono text-[11px] font-semibold tracking-[0.2em] text-chalk-signal">
                <span>01</span>
                <span className="h-px w-10 bg-chalk-signal/50" aria-hidden="true" />
                <span>LIVE CLIENT WEBSITES</span>
              </div>
              <KineticMaskHeading
                as="h2"
                text="Filter by industry."
                highlightWord="industry."
                highlightClass="text-chalk-signal"
                className="mt-3 font-bricolage text-[clamp(34px,4.5vw,56px)] font-bold leading-[1.05] tracking-[-0.03em] text-chalk-ink"
              />
            </div>

            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects by industry">
              {CATEGORIES.map((cat) => {
                const selected = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveCategory(cat)}
                    className={[
                      "min-h-[42px] rounded-full px-5 py-2 font-mono text-[11px] tracking-[0.12em] transition-all duration-200",
                      selected
                        ? "bg-chalk-ink font-semibold text-chalk shadow-sm"
                        : "border border-chalk-hairline bg-chalk-surface/75 text-chalk-muted hover:border-chalk-ink hover:text-chalk-ink",
                    ].join(" ")}
                  >
                    {cat.toUpperCase()}
                  </button>
                );
              })}
            </div>
          </div>

          <motion.div layout className="mt-12 grid gap-7 md:grid-cols-2">
            <AnimatePresence mode="popLayout">
              {filteredClients.map((client) => (
                <motion.div
                  key={client.id}
                  layout
                  initial={{ opacity: 0, scale: 0.97, y: 14 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: -10 }}
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                >
                  <ImageWarpFrame className="h-full">
                  <TiltCard
                    maxTilt={5}
                    maxGlare={0.1}
                    className="group flex h-full flex-col overflow-hidden rounded-[6px] border border-chalk-hairline bg-chalk-surface shadow-[0_18px_40px_rgba(17,16,14,0.09)]"
                  >
                    <DeviceMockupStage
                      desktopImage={client.desktopImage}
                      mobileImage={client.mobileImage}
                      alt={client.name}
                      accent={client.accent}
                      theme="light"
                    />
                    <div className="flex flex-1 flex-col border-t border-chalk-hairline p-7">
                      <div className="flex items-center justify-between gap-2 font-mono text-[10.5px] tracking-[0.14em] text-chalk-muted">
                        <span>{client.category.toUpperCase()}</span>
                        <span>{client.location}</span>
                      </div>
                      <h3 className="mt-2.5 font-bricolage text-[28px] font-bold leading-tight tracking-[-0.02em] text-chalk-ink">
                        {client.name}
                      </h3>
                      <p className="mt-3 font-sans text-[15px] leading-[1.7] text-chalk-muted">
                        {client.summary}
                      </p>
                      <ul className="mt-5 flex flex-wrap gap-2">
                        {client.highlights.map((h) => (
                          <li
                            key={h}
                            className="inline-flex items-center gap-1.5 rounded-full border border-chalk-hairline bg-chalk px-3 py-1 font-mono text-[10.5px] text-chalk-ink"
                          >
                            <CheckCircle2 className="h-3.5 w-3.5 text-chalk-signal" />
                            {h}
                          </li>
                        ))}
                      </ul>
                      <div className="mt-6 flex items-center justify-between border-t border-chalk-hairline pt-4">
                        <span className="font-mono text-[11px] text-chalk-muted">{client.urlLabel}</span>
                        <a
                          href={client.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold tracking-[0.12em] text-chalk-ink transition-colors hover:text-chalk-signal"
                        >
                          VISIT SITE
                          <ArrowUpRight className="h-4 w-4" />
                        </a>
                      </div>
                    </div>
                  </TiltCard>
                  </ImageWarpFrame>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* TRANSITION 2: HONEYCOMB HEX LIFT (WARM CHALK -> DEEP OBSIDIAN) */}
      <div className="sl-defer-section"><HoneycombHexLiftBridge direction="light-to-dark" /></div>

      {/* SILO 03: DEEP OBSIDIAN — FLAGSHIP SYSTEMS (Chakra Petch + ScrambleDecodeHeading + Emerald) */}
      <section id="flagship-systems" className="sl-defer-section relative overflow-hidden bg-[#04070d] py-28 sm:py-40">
        <ScrollDriftField variant="scrub-columns" tone="dark" />
        <DeferredMount whenNearOnly rootMargin="900px 0px"><NocturneForestCanvas /></DeferredMount>
        <ParallaxLayer
          speed={28}
          className="pointer-events-none absolute right-6 top-10 select-none font-chakra text-[170px] font-semibold leading-none text-emerald/[0.06] sm:text-[240px]"
        >
          <span aria-hidden="true">03</span>
        </ParallaxLayer>

        <div className="relative z-10 mx-auto max-w-[1260px] px-[clamp(16px,4vw,48px)]">
          <div className="flex min-h-[46vh] flex-col justify-end pb-14 pt-10 sm:min-h-[48vh] sm:pb-20">
            <div className="max-w-[740px]">
              <span className="inline-block rounded-full border border-sky-400/30 bg-[#071324]/65 px-3.5 py-1 font-mono text-[10.5px] tracking-[0.2em] text-sky-300 backdrop-blur-sm">
                [ 02 · FLAGSHIP SYSTEMS &amp; AUTOMATION BUILDS ]
              </span>
              <ScrambleDecodeHeading
                as="h2"
                text="Custom platforms, intake engines, and agency tools."
                highlightWord="intake"
                highlightClass="text-sky-300"
                className="mt-4 font-chakra text-[clamp(32px,4.5vw,56px)] font-semibold leading-[1.05] tracking-[-0.02em] text-bone drop-shadow-[0_6px_28px_rgba(0,0,0,0.85)]"
              />
            </div>
          </div>

          {/* Original 3 Flagships (AutoShow Dealer OS, Redeemed & Rising, Sabela Estates) */}
          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            {FLAGSHIP_OUTCOMES.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-[6px] border border-sky-400/15 bg-[#080d17]/78 p-7 shadow-[0_18px_40px_rgba(0,0,0,0.5)] backdrop-blur-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 font-mono text-[10.5px] tracking-[0.14em]">
                    <span className="text-grey">{item.tag}</span>
                    <span className="font-semibold" style={{ color: item.tone }}>
                      ● {item.status}
                    </span>
                  </div>
                  <h3 className="mt-4 font-syne text-[24px] font-bold leading-tight text-bone">
                    {item.name}
                  </h3>
                  <p className="mt-3 font-sans text-[14.5px] leading-[1.7] text-bone-dim">
                    {item.challenge}
                  </p>
                  <p className="mt-3 border-l-2 border-amber/50 pl-3.5 font-sans text-[14px] leading-[1.65] text-bone-bright">
                    {item.outcome}
                  </p>
                </div>
                {item.href && (
                  <div className="mt-6 border-t border-hairline pt-4">
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold tracking-[0.12em] text-amber hover:text-bone"
                    >
                      {item.cta || "OPEN LIVE"}
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>
                )}
              </article>
            ))}
          </div>

          {/* HARVEY ROAD AUTO DEALER INTAKE SYSTEM (distinct from AutoShow Dealer OS) */}
          <article
            id="harvey-road"
            className="mt-8 rounded-[6px] border border-signal/35 bg-ink-raised/95 p-7 shadow-[0_24px_60px_rgba(0,0,0,0.55)] sm:p-9"
          >
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-center gap-3 font-mono text-[10.5px] tracking-[0.16em]">
                  <span className="text-signal">{HARVEY_ROAD_BUILD.tag}</span>
                  <span className="rounded-full border border-amber/40 bg-amber/10 px-2.5 py-0.5 text-amber">
                    {HARVEY_ROAD_BUILD.status}
                  </span>
                </div>
                <h3 className="mt-3 font-syne text-[clamp(24px,3vw,34px)] font-bold leading-tight text-bone">
                  {HARVEY_ROAD_BUILD.name}
                </h3>
                <p className="mt-3 font-sans text-[15px] leading-[1.72] text-bone-dim">
                  {HARVEY_ROAD_BUILD.problem}
                </p>
                <p className="mt-3 font-sans text-[14.5px] leading-[1.72] text-bone-bright">
                  {HARVEY_ROAD_BUILD.solution}
                </p>
                <div className="mt-5 flex flex-wrap gap-3 font-mono text-[11.5px]">
                  <span className="rounded-[2px] border border-emerald/40 bg-emerald/10 px-3 py-1.5 font-semibold text-emerald">
                    {HARVEY_ROAD_BUILD.result}
                  </span>
                  <span className="rounded-[2px] border border-hairline bg-ink px-3 py-1.5 text-bone-bright">
                    {HARVEY_ROAD_BUILD.pricingAnchor}
                  </span>
                </div>
              </div>

              {/* Diagrammatic 6-step pipeline visual */}
              <div className="rounded-[6px] border border-hairline bg-ink/85 p-5 lg:col-span-5">
                <div className="mb-4 flex items-center gap-2 font-mono text-[10.5px] tracking-[0.16em] text-amber">
                  <Workflow className="h-4 w-4" />
                  10-AGENT LEAD-TO-REVIEW PIPELINE
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  {HARVEY_ROAD_BUILD.pipeline.map((step, i) => (
                    <div
                      key={step}
                      className="flex items-center gap-2 rounded-[4px] border border-hairline bg-ink-raised px-3 py-2.5"
                    >
                      <span className="font-mono text-[10px] font-semibold text-signal">0{i + 1}</span>
                      <span className="font-sans text-[12.5px] font-medium text-bone-bright">{step}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </article>

          {/* JOURNEY VISUALIZER (public showcase linking to /portal & /login, zero private client data) */}
          <article
            id="journey-visualizer"
            className="mt-8 rounded-[6px] border border-hairline-hover bg-ink-raised/95 p-7 sm:p-9"
          >
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <span className="font-mono text-[10.5px] tracking-[0.16em] text-emerald">
                  {JOURNEY_VISUALIZER_SHOWCASE.tag}
                </span>
                <h3 className="mt-2 font-syne text-[clamp(24px,3vw,34px)] font-bold text-bone">
                  {JOURNEY_VISUALIZER_SHOWCASE.name}
                </h3>
                <p className="mt-2.5 max-w-[64ch] font-sans text-[15px] leading-[1.7] text-bone-dim">
                  {JOURNEY_VISUALIZER_SHOWCASE.summary}
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/portal"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-[2px] bg-emerald px-5 py-2.5 font-mono text-[11px] font-semibold tracking-[0.12em] text-ink transition-opacity hover:opacity-90"
                >
                  OPEN CLIENT PORTAL
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/login"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-[2px] border border-hairline-hover px-5 py-2.5 font-mono text-[11px] tracking-[0.12em] text-bone-bright hover:border-bone hover:text-bone"
                >
                  <Lock className="h-3.5 w-3.5" />
                  CLIENT SIGN IN
                </Link>
              </div>
            </div>

            <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
              {JOURNEY_VISUALIZER_SHOWCASE.stages.map((st, idx) => (
                <div
                  key={st.step}
                  className="relative rounded-[4px] border border-hairline bg-ink/85 p-4"
                >
                  <div className="flex items-center justify-between font-mono text-[10px] text-emerald">
                    <span>STAGE {st.step}</span>
                    {idx < JOURNEY_VISUALIZER_SHOWCASE.stages.length - 1 && (
                      <ArrowRight className="hidden h-3 w-3 text-grey lg:block" />
                    )}
                  </div>
                  <div className="mt-2 font-syne text-[16px] font-bold text-bone">{st.name}</div>
                  <div className="mt-1 font-mono text-[10.5px] text-amber">{st.owner}</div>
                  <div className="mt-2 font-sans text-[12px] text-bone-dim">{st.signal}</div>
                </div>
              ))}
            </div>
          </article>

          {/* DUMMY-PROOF LECTURE & INFO VIDEO SYSTEM */}
          <article
            id="lecture-system"
            className="mt-8 rounded-[6px] border border-hairline bg-ink-raised/92 p-7 sm:p-9"
          >
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <span className="inline-flex items-center gap-2 font-mono text-[10.5px] tracking-[0.16em] text-amber">
                  <PlayCircle className="h-3.5 w-3.5" />
                  {LECTURE_VIDEO_SYSTEM.tag}
                </span>
                <h3 className="mt-2 font-syne text-[clamp(24px,3vw,34px)] font-bold text-bone">
                  {LECTURE_VIDEO_SYSTEM.name}
                </h3>
                <p className="mt-2.5 max-w-[66ch] font-sans text-[15px] leading-[1.7] text-bone-dim">
                  {LECTURE_VIDEO_SYSTEM.summary}
                </p>
              </div>
              <Link
                href="/start-a-build"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-[2px] border border-amber/50 bg-amber/10 px-5 py-2.5 font-mono text-[11px] font-semibold tracking-[0.12em] text-amber hover:bg-amber hover:text-ink"
              >
                BOOK A LIVE DEMO
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>

            {/* Tech Evolution Path */}
            <div className="mt-6 flex flex-wrap items-center gap-2 font-mono text-[11px]">
              {LECTURE_VIDEO_SYSTEM.evolution.map((stage, i) => (
                <span key={stage} className="inline-flex items-center gap-2">
                  <span
                    className={[
                      "rounded-full border px-3 py-1",
                      i === LECTURE_VIDEO_SYSTEM.evolution.length - 1
                        ? "border-signal bg-signal/15 font-semibold text-signal"
                        : "border-hairline bg-ink text-bone-bright",
                    ].join(" ")}
                  >
                    {stage}
                  </span>
                  {i < LECTURE_VIDEO_SYSTEM.evolution.length - 1 && (
                    <ArrowRight className="h-3.5 w-3.5 text-grey" />
                  )}
                </span>
              ))}
            </div>

            {/* 6-Slide Storyboard Grid */}
            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
              {LECTURE_VIDEO_SYSTEM.storyboard.map((s) => (
                <div key={s.slide} className="rounded-[4px] border border-hairline bg-ink/80 p-3.5">
                  <div className="font-mono text-[10px] text-amber">SLIDE {s.slide}</div>
                  <div className="mt-1 font-syne text-[15px] font-bold text-bone">{s.title}</div>
                  <p className="mt-1.5 font-sans text-[12px] leading-[1.55] text-bone-dim">{s.detail}</p>
                </div>
              ))}
            </div>
          </article>
        </div>
      </section>


      {/* SILO 03B: DEEP OBSIDIAN — BRANDED GAMES & INTERACTIVE PLAYGROUND */}
      <section id="branded-games" className="sl-defer-section sl-texture-obsidian relative overflow-hidden border-t border-hairline py-24 sm:py-32">
        <ScrollDriftField variant="mirror-diagonals" tone="dark" />
        <div className="relative z-10 mx-auto max-w-[1260px] px-[clamp(16px,4vw,48px)]">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-[700px]">
              <span className="inline-block font-mono text-[11px] tracking-[0.2em] text-amber">
                [ 02B · BRANDED GAMES FOR BUSINESSES ]
              </span>
              <h2 className="mt-3 font-syne text-[clamp(30px,4.2vw,52px)] font-extrabold leading-[1.05] tracking-[-0.02em] text-bone">
                Playable games built for <span className="text-signal">real brands.</span>
              </h2>
              <p className="mt-3 max-w-[58ch] font-sans text-[15px] leading-[1.7] text-bone-dim">
                Custom mobile and browser games that turn promos, showrooms, and loyalty rewards into something customers play and share.
              </p>
            </div>
            <Link
              href="/start-a-build"
              className="inline-flex min-h-[44px] items-center gap-2 self-start rounded-[3px] border border-signal bg-signal/12 px-5 py-2.5 font-mono text-[11px] font-semibold tracking-[0.12em] text-bone transition-colors hover:bg-signal hover:text-ink md:self-end"
            >
              COMMISSION A BRANDED GAME
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* Prominent Bruno Simon-inspired 3D Car Arena */}
          <InteractiveDriveArena />

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {BRANDED_GAMES.map((game) => (
              <div id={`game-${game.id}`} key={game.id} className="sl-glow-card group scroll-mt-24">
                <article className="sl-glow-card-inner flex flex-col overflow-hidden">
                  <BuildMediaFrame
                    src={game.image}
                    alt={`${game.name} — ${game.badge.toLowerCase()} by SabelaLogic`}
                    frame={game.frame || "landscape"}
                    tone="dark"
                    badge={game.status}
                    aspectClass="aspect-[16/10]"
                  />
                  <div className="flex flex-1 flex-col p-6">
                    <span className="font-mono text-[10.5px] tracking-[0.16em] text-signal">
                      {game.badge}
                    </span>
                    <h3 className="mt-2 font-syne text-[23px] font-bold leading-tight text-bone">
                      {game.name}
                    </h3>
                    <p className="mt-2 flex-1 font-sans text-[14px] leading-[1.68] text-bone-dim">
                      {game.summary}
                    </p>
                    {(game.href || game.href2) ? (
                      <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-hairline pt-4 font-mono text-[11px] font-semibold tracking-[0.1em]">
                        {game.href && (
                          <a
                            href={game.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-signal hover:underline"
                          >
                            {game.hrefLabel || "PLAY LIVE"}
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        )}
                        {game.href2 && (
                          <a
                            href={game.href2}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-bone-dim transition-colors hover:text-amber"
                          >
                            {game.href2Label || "TRY DEMO"}
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </div>
                    ) : (
                      <div className="mt-5 border-t border-hairline pt-4 font-mono text-[10.5px] tracking-[0.12em] text-bone-dim">
                        Built for Bloemfontein Mag Repairs
                      </div>
                    )}
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TRANSITION 3: ATMOSPHERIC DISSOLVE (DEEP OBSIDIAN -> WARM CHALK) */}
      <div className="sl-defer-section"><AtmosphericDissolveBridge direction="dark-to-light" /></div>

      {/* SILO 04: WARM CHALK — ENGINEERING ROSTER (Archivo Black + OutlineToFillHeading + Deep Indigo + Physics Chips) */}
      <section id="product-builds" className="sl-defer-section sl-texture-chalk relative overflow-hidden py-24 sm:py-32">
        <ScrollDriftField variant="parallax-blocks" tone="light" />
        <DeferredMount whenNearOnly rootMargin="900px 0px"><WeightlessDriftLayer /></DeferredMount>
        <ParallaxLayer speed={-16} className="pointer-events-none absolute -inset-y-14 inset-x-0 opacity-[0.06]">
          <div className="h-full w-full bg-[radial-gradient(#4338ca_1px,transparent_1px)] [background-size:26px_26px]" />
        </ParallaxLayer>
        <ParallaxLayer
          speed={22}
          className="pointer-events-none absolute -left-4 bottom-8 select-none font-archivo text-[160px] leading-none text-[#4338ca]/[0.055] sm:text-[230px]"
        >
          <span aria-hidden="true">04</span>
        </ParallaxLayer>
        <div className="relative z-10 mx-auto max-w-[1260px] px-[clamp(16px,4vw,48px)]">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="inline-block rounded-[2px] border border-dashed border-[#4338ca]/45 px-3 py-1 font-mono text-[10.5px] font-semibold tracking-[0.18em] text-[#4338ca]">
                03 · ENGINEERING &amp; PRODUCT ROSTER
              </span>
              <OutlineToFillHeading
                as="h2"
                text="Apps, internal tools & R&D builds."
                highlightWord="R&D"
                highlightClass="text-[#4338ca]"
                className="mt-3 font-archivo text-[clamp(30px,4vw,48px)] font-normal leading-[1.06] tracking-[-0.02em] text-chalk-ink"
              />
            </div>

            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter archive by status">
              {FILTERS.map((st) => {
                const active = archiveFilter === st;
                return (
                  <button
                    key={st}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setArchiveFilter(st)}
                    className={[
                      "min-h-[40px] rounded-full px-4 py-1.5 font-mono text-[10.5px] tracking-[0.12em] transition-colors",
                      active
                        ? "bg-chalk-ink font-semibold text-chalk"
                        : "border border-chalk-hairline bg-chalk-surface text-chalk-muted hover:border-chalk-ink hover:text-chalk-ink",
                    ].join(" ")}
                  >
                    {st}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="sl-weightless-stage mt-14 grid items-start gap-x-9 gap-y-20 px-6 md:grid-cols-2 md:gap-y-12 md:px-0 lg:grid-cols-3 lg:gap-x-11 lg:gap-y-16">
            {visibleArchive.map((proj, idx) => {
              const colOffset =
                idx % 3 === 1
                  ? "lg:mt-10"
                  : idx % 3 === 2
                    ? "lg:mt-4"
                    : "";
              const floatClass = proj.image
                ? idx % 3 === 0
                  ? "sl-weightless-card"
                  : idx % 3 === 1
                    ? "sl-weightless-card-alt"
                    : "sl-weightless-card-tilt"
                : "shadow-[0_14px_32px_rgba(17,16,14,0.07)]";
              return (
              <article
                id={`build-${proj.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`}
                key={proj.name}
                style={proj.image ? { animationDelay: `${(idx % 5) * -1.6}s` } : undefined}
                className={[
                  "group flex flex-col justify-between overflow-hidden rounded-[10px] border border-chalk-hairline bg-chalk-surface/96 transition-colors hover:border-[#4338ca]/60",
                  colOffset,
                  floatClass,
                ].join(" ")}
              >
                {proj.image ? (
                  <BuildMediaFrame
                    src={proj.image}
                    alt={`${proj.name} — ${proj.kind} by SabelaLogic`}
                    frame={proj.frame || "landscape"}
                    tone="chalk"
                    sizes="(max-width: 768px) 100vw, 400px"
                    aspectClass="aspect-[16/10]"
                  />
                ) : (
                  <div className="flex items-center justify-between border-b border-chalk-hairline bg-chalk px-5 py-3.5">
                    <span className="font-mono text-[10px] tracking-[0.14em] text-chalk-muted">
                      {proj.kind.toUpperCase()}
                    </span>
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: TONE[proj.status] }}
                    />
                  </div>
                )}

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between gap-2 font-mono text-[10.5px] tracking-[0.14em]">
                    <span className="text-chalk-muted">{proj.kind.toUpperCase()}</span>
                    <span className="font-semibold" style={{ color: TONE[proj.status] }}>
                      {proj.status}
                    </span>
                  </div>
                  <h3 className="mt-2.5 font-space text-[22px] font-bold leading-tight text-chalk-ink">
                    {proj.name}
                  </h3>
                  <p className="mt-2.5 flex-1 font-sans text-[14px] leading-[1.68] text-chalk-muted">
                    {proj.summary}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {proj.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-[2px] border border-chalk-hairline bg-chalk px-2.5 py-0.5 font-mono text-[10px] text-chalk-ink"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  {proj.href && (
                    <div className="mt-5 border-t border-chalk-hairline pt-3.5">
                      {proj.href.startsWith("/") ? (
                        <Link
                          href={proj.href}
                          className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold tracking-[0.1em] text-chalk-signal hover:underline"
                        >
                          {proj.hrefLabel || "OPEN LIVE"}
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                      ) : (
                        <a
                          href={proj.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold tracking-[0.1em] text-chalk-signal hover:underline"
                        >
                          {proj.hrefLabel || "OPEN LIVE"}
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </article>
              );
            })}
          </div>
          <PhysicsChipsStage
            tone="chalk"
            accentColor="#4338ca"
            items={[
              "Web Apps",
              "Client Portals",
              "Dealer Intake",
              "PDF & Media Tools",
              "AI Agents",
              "Android Builds",
            ]}
          />
        </div>
      </section>
    </>
  );
}
