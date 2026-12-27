"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Layers, Sparkles, Compass, ShieldCheck, MessageCircle } from "lucide-react";
import { CONTACT } from "@/lib/data/site-content";
import { SHOWROOM_CLIENTS } from "@/lib/data/studio-catalog";
import { FOUNDATION_LEAKS, PORTFOLIO_METRICS, ROI_PROOF_ROWS } from "@/lib/data/portfolio-builds";
import { ShaderPortraitCanvas } from "@/components/studio/ShaderPortraitCanvas";
import dynamic from "next/dynamic";
import { DeferredMount } from "@/components/studio/DeferredMount";
const LuminousTrailCanvas = dynamic(() => import("@/components/studio/LuminousDepthStage").then((m) => m.LuminousTrailCanvas), { ssr: false });
const SculpturalStage3D = dynamic(() => import("@/components/studio/SculpturalStage3D").then((m) => m.SculpturalStage3D), { ssr: false });
import { TypedOutcome } from "@/components/studio/TypedOutcome";
import { TiltCard } from "@/components/studio/TiltCard";
import { DeviceMockupStage } from "@/components/studio/DeviceMockupStage";
const BouncyFlatShapes = dynamic(() => import("@/components/studio/BouncyFlatShapes").then((m) => m.BouncyFlatShapes), { ssr: false });
import {
  SplitHeadline,
  OutlineToFillHeading,
  UnderlineDrawHeading,
  ScrollColourShiftHeading,
  GradientSweepHeading,
  ParallaxLayer,
} from "@/components/studio/MotionPrimitives";
import { ImageWarpFrame } from "@/components/studio/SiloEffects";
const PhysicsChipsStage = dynamic(() => import("@/components/studio/SiloEffects").then((m) => m.PhysicsChipsStage), { ssr: false });
import {
  AtmosphericDissolveBridge,
  HoneycombHexLiftBridge,
  DepthOfFieldParallaxBridge,
  KineticLouvreBridge,
} from "@/components/transitions/SiloBridges";
import { ScrollDriftField } from "@/components/studio/ScrollDriftField";

const STUDIO_DOORWAYS = [
  {
    index: "01",
    href: "/work",
    eyebrow: "CLIENT SHOWROOM & ARCHIVE",
    title: "Live Work, Case Systems & Builds",
    summary:
      "Explore live South African client sites, Harvey Road auto intake, Journey Visualizer, and our full engineering archive.",
    icon: Compass,
  },
  {
    index: "02",
    href: "/systems",
    eyebrow: "20 AI AGENTS & 42 DOORS",
    title: "Foundation First & 20 Automations",
    summary:
      "Fix the 5 revenue leaks, inspect all 20 specialist agents across 5 phases, and review transparent ZAR models.",
    icon: Layers,
  },
  {
    index: "03",
    href: "/start-a-build",
    eyebrow: "BUILD YOUR ONE & CONFIGURATOR",
    title: "Configure Your System",
    summary:
      "Pick your business type to see your #1 starting agent, then build your custom ZAR quote and lock your slot.",
    icon: Sparkles,
  },
  {
    index: "04",
    href: "/portal",
    eyebrow: "CLIENT WORKSPACE",
    title: "Track Your Project",
    summary:
      "Private client portal for brand uploads, live previews, milestone sign-offs, and invoices.",
    icon: ShieldCheck,
  },
];

export function HomeGallery() {
  const [shaderHovered, setShaderHovered] = useState(false);
  const [plateIdx, setPlateIdx] = useState(0);

  const featuredClients = SHOWROOM_CLIENTS;
  const waLink = "https://wa.me/" + CONTACT.whatsappNumber.replace(/[^0-9]/g, "");

  return (
    <>
      {/* SILO 01: DARK — LIVING PORTRAIT HERO (Newsreader + SplitHeadline + Crimson/Amber) */}
      <section
        aria-label="SabelaLogic Studio Introduction"
        onPointerEnter={() => setShaderHovered(true)}
        onPointerLeave={() => setShaderHovered(false)}
        className="relative flex min-h-[calc(100svh-62px)] items-center overflow-hidden bg-ink pb-24 pt-16 sm:py-24"
      >
        <ParallaxLayer speed={-14} className="pointer-events-none absolute -inset-y-10 inset-x-0">
          <ShaderPortraitCanvas hovered={shaderHovered} secondaryIndex={plateIdx} />
        </ParallaxLayer>
        <ParallaxLayer
          speed={22}
          className="pointer-events-none absolute right-6 bottom-12 hidden font-mono text-[10px] tracking-[0.26em] text-bone/25 lg:block"
        >
          <span>29.0852° S · 26.1596° E · BLOEMFONTEIN</span>
        </ParallaxLayer>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/20 sm:via-ink/25 sm:to-transparent" />

        <div className="relative z-10 mx-auto w-full max-w-[1360px] px-[clamp(16px,4vw,48px)]">
          <div className="max-w-[700px]">
            <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-bone/15 bg-ink/70 px-4 py-1.5 font-mono text-[10.5px] tracking-[0.18em] text-bone-bright backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-signal shadow-[0_0_10px_#e04a3a]" />
              BLOEMFONTEIN · SOUTH AFRICA · EST. 2024
            </div>

            <SplitHeadline
              as="h1"
              immediate
              text="Web, app & software development built to recover revenue."
              highlightWord="recover"
              highlightClass="italic text-signal"
              className="font-display text-[clamp(38px,5.8vw,78px)] font-normal leading-[1.03] tracking-[-0.025em] text-bone"
            />

            <p className="mt-5 font-mono text-[12px] tracking-[0.12em] text-amber sm:text-[13px]">
              <TypedOutcome
                strings={[
                  "FOUNDATION FIRST. THEN 20 AI AUTOMATION AGENTS.",
                  "WEBSITES IN 7 DAYS · WEB APPS IN 10 DAYS · CLEAR ZAR PRICING.",
                  "MISSED CALL RECOVERY · WHATSAPP BOOKINGS · PAYSTACK READY.",
                ]}
              />
            </p>

            <p className="mt-5 max-w-[50ch] font-sans text-[16px] leading-[1.72] text-bone-bright/90">
              Custom websites, web apps, and business automation built directly by Lunga Xhamela in Bloemfontein for South African businesses ready to stop losing leads and scale cleanly.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <Link
                href="/start-a-build"
                className="sl-submit inline-flex min-h-[48px] items-center gap-2.5 rounded-[2px] bg-signal px-7 py-3.5 font-mono text-[12px] font-semibold tracking-[0.12em] text-ink"
              >
                START A BUILD
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                href="/work"
                className="inline-flex min-h-[48px] items-center gap-2.5 rounded-[2px] border border-bone/25 bg-ink/55 px-7 py-3.5 font-mono text-[12px] tracking-[0.12em] text-bone backdrop-blur-md transition-colors hover:border-signal hover:text-signal"
              >
                EXPLORE LIVE WORK
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={() => setPlateIdx((p) => (p + 1) % 3)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-bone/15 bg-ink/50 px-4 py-2 font-mono text-[10.5px] tracking-[0.14em] text-bone-dim backdrop-blur-md transition-colors hover:border-amber/60 hover:text-amber"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-amber" />
                SHIFT HERO ATMOSPHERE
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Everything below the hero is laid out and painted only as it nears the screen. */}
      <div className="sl-below-fold">
      {/* TRANSITION 1: ATMOSPHERIC DISSOLVE (DARK -> WARM CHALK) */}
      <AtmosphericDissolveBridge direction="dark-to-light" />

      {/* SILO 02: WARM CHALK — FOUNDATION FIRST & 5 LEAKS (Syne + OutlineToFillHeading + Deep Terracotta + Physics Chips) */}
      <section className="sl-texture-chalk relative overflow-hidden py-24 sm:py-36">
        <ScrollDriftField variant="glide-lines" tone="light" />
        <ParallaxLayer
          speed={-24}
          className="pointer-events-none absolute -inset-y-20 inset-x-0 opacity-[0.1] mix-blend-multiply"
        >
          <picture>
            <source media="(max-width: 640px)" srcSet="/hero/bg-2-mobile.avif" type="image/avif" />
            <source media="(max-width: 640px)" srcSet="/hero/bg-2-mobile.webp" type="image/webp" />
            <img src="/hero/bg-2.webp" alt="" width={1100} height={616} loading="lazy" decoding="async" className="h-full w-full object-cover object-center grayscale contrast-125" />
          </picture>
        </ParallaxLayer>
        <ParallaxLayer
          speed={26}
          className="pointer-events-none absolute -right-4 top-8 select-none font-syne text-[180px] font-extrabold leading-none text-chalk-ink/[0.045] sm:text-[260px]"
        >
          <span aria-hidden="true">05</span>
        </ParallaxLayer>

        <div className="relative z-10 mx-auto max-w-[1260px] px-[clamp(16px,4vw,48px)]">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3 font-mono text-[11px] font-semibold tracking-[0.2em] text-[#9a471f]">
                <span>01</span>
                <span className="h-px w-10 bg-[#9a471f]/50" aria-hidden="true" />
                <span>FOUNDATION FIRST. THEN BUILD.</span>
              </div>
              <OutlineToFillHeading
                as="h2"
                text="Fix the five leaks before layering automation."
                highlightWord="five"
                highlightClass="text-[#9a471f]"
                className="mt-5 font-syne text-[clamp(34px,4.6vw,58px)] font-extrabold leading-[1.04] tracking-[-0.03em] text-chalk-ink"
              />
            </div>
            <p className="border-l-2 border-[#9a471f]/45 pl-5 font-sans text-[16px] leading-[1.78] text-chalk-muted lg:col-span-5">
              Most agencies sell you another app. We fix the five places South African businesses quietly lose money — missed calls, slow WhatsApp replies, no-shows, late invoices, and zero follow-up — then wire 20 specialist agents on top.
            </p>
          </div>

          {/* 4 Portfolio Metrics */}
          <div className="mt-16 grid grid-cols-2 gap-6 border-t border-chalk-hairline pt-10 lg:grid-cols-4 lg:gap-10">
            {PORTFOLIO_METRICS.map((stat, idx) => (
              <div
                key={stat.label}
                className="flex flex-col border-l-2 border-[#9a471f]/35 pl-5 sm:pl-6"
                style={{ marginTop: idx % 2 === 1 ? 14 : 0 }}
              >
                <span className="font-syne text-[clamp(40px,4.8vw,62px)] font-extrabold leading-none tracking-[-0.04em] text-chalk-ink">
                  {stat.value}
                </span>
                <span className="mt-3 font-mono text-[10.5px] font-medium leading-[1.55] tracking-[0.14em] text-chalk-muted">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>

          {/* 5 Leaks Compact Strip */}
          <div className="mt-12 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
            {FOUNDATION_LEAKS.map((leak) => (
              <div
                key={leak.id}
                className="rounded-[6px] border border-chalk-hairline bg-chalk-surface/92 p-4 shadow-[0_8px_24px_rgba(17,16,14,0.06)] transition-transform duration-200 hover:-translate-y-1"
              >
                <div className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[#9a471f]">
                  {leak.code}
                </div>
                <div className="mt-1.5 font-syne text-[18px] font-bold text-chalk-ink">
                  {leak.title}
                </div>
                <div className="mt-1 font-mono text-[11px] font-semibold text-chalk-ink/80">
                  {leak.stat}
                </div>
              </div>
            ))}
          </div>

          <PhysicsChipsStage
            tone="chalk"
            accentColor="#9a471f"
            items={[
              "Missed Calls Recovered",
              "WhatsApp < 60s",
              "Zero No-Shows",
              "Auto Invoice Chaser",
              "48h Pilot Launch",
              "Clear ZAR Pricing",
            ]}
          />
        </div>
      </section>

      {/* TRANSITION 2: 3D HONEYCOMB HEX-TILE LIFT (WARM CHALK -> DEEP OBSIDIAN) */}
      <HoneycombHexLiftBridge direction="light-to-dark" />

      {/* SILO 03: DEEP OBSIDIAN — ARCHITECTURAL CRAFT & CLIENT SHOWCASE (Cormorant Garamond + UnderlineDrawHeading + Amber + Particle Field) */}
      <section className="sl-texture-obsidian relative overflow-hidden py-24 sm:py-36">
        <ScrollDriftField variant="parallax-blocks" tone="dark" />
        <ParallaxLayer speed={-18} className="pointer-events-none absolute -inset-y-16 inset-x-0 opacity-[0.15]">
          <picture>
            <source media="(max-width: 640px)" srcSet="/hero/bg-3-mobile.avif" type="image/avif" />
            <source media="(max-width: 640px)" srcSet="/hero/bg-3-mobile.webp" type="image/webp" />
            <img src="/hero/bg-3.webp" alt="" width={1100} height={616} loading="lazy" decoding="async" className="h-full w-full object-cover object-center" />
          </picture>
          <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/60 to-ink" />
        </ParallaxLayer>

        <ParallaxLayer
          speed={24}
          className="pointer-events-none absolute inset-x-0 top-10 overflow-hidden opacity-[0.05]"
        >
          <div className="sl-gallery-marquee font-cormorant text-[92px] italic tracking-[0.04em] text-bone" aria-hidden="true">
            <span className="pr-14">BESPOKE SYSTEMS · LIVE CLIENT PLATFORMS · SOUTH AFRICAN CRAFT ·</span>
            <span className="pr-14">BESPOKE SYSTEMS · LIVE CLIENT PLATFORMS · SOUTH AFRICAN CRAFT ·</span>
          </div>
        </ParallaxLayer>

        <div className="relative z-10 mx-auto max-w-[1340px] px-[clamp(16px,4vw,48px)]">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="inline-block font-mono text-[11px] tracking-[0.2em] text-amber">
                [ 02 · ARCHITECTURAL DIGITAL CRAFT ]
              </span>
              <UnderlineDrawHeading
                as="h2"
                text="Built to feel like a flagship, not a template."
                highlightWord="flagship,"
                highlightClass="text-amber"
                underlineColor="#f2a93b"
                className="mt-4 font-cormorant text-[clamp(44px,5.8vw,76px)] font-medium italic leading-[1.01] tracking-[-0.015em] text-bone"
              />
              <p className="mt-6 max-w-[46ch] font-sans text-[16.5px] leading-[1.78] text-bone-bright/85">
                Every client build pairs unmistakable visual craft with crisp desktop and mobile execution — from lending calculators and salon lookbooks to live repair triage and automated WhatsApp intake.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/work"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-[2px] border border-amber/50 bg-amber/10 px-6 py-3 font-mono text-[11.5px] font-medium tracking-[0.12em] text-amber transition-colors hover:bg-amber hover:text-ink"
                >
                  OPEN FULL SHOWROOM
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/systems"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-[2px] border border-hairline-hover px-6 py-3 font-mono text-[11.5px] tracking-[0.12em] text-bone-bright transition-colors hover:border-bone hover:text-bone"
                >
                  EXPLORE 20 AGENTS
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <SculpturalStage3D />
            </div>
          </div>

          {/* All 4 Live Client Showcase Cards */}
          <div className="mt-16 grid gap-7 md:grid-cols-2">
            {featuredClients.map((client) => (
              <ImageWarpFrame key={client.id} className="h-full">
                <TiltCard
                  maxTilt={5}
                  className="group flex h-full flex-col overflow-hidden rounded-[6px] border border-hairline bg-ink-raised/95 shadow-[0_24px_56px_rgba(0,0,0,0.65)] transition-colors hover:border-amber/40"
                >
                  <DeviceMockupStage
                    desktopImage={client.desktopImage}
                    mobileImage={client.mobileImage}
                    alt={client.name}
                    accent={client.accent}
                    theme="dark"
                    compact
                  />
                  <div className="flex flex-1 flex-col border-t border-hairline p-6">
                    <div className="flex items-center justify-between gap-2 font-mono text-[10px] tracking-[0.16em] text-grey">
                      <span>{client.category.toUpperCase()}</span>
                      <span>{client.location.toUpperCase()}</span>
                    </div>
                    <h3 className="mt-2.5 font-cormorant text-[30px] font-semibold leading-tight text-bone">
                      {client.name}
                    </h3>
                    <p className="mt-2 flex-1 font-sans text-[14.5px] leading-[1.65] text-bone-dim">
                      {client.outcomeMetric}
                    </p>
                    <div className="mt-5 flex items-center justify-between border-t border-hairline pt-4 font-mono text-[11px] tracking-[0.1em]">
                      <a
                        href={client.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-bone transition-colors hover:text-signal"
                      >
                        VISIT LIVE
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                      <Link href="/work" className="text-grey transition-colors hover:text-bone">
                        FULL ARCHIVE →
                      </Link>
                    </div>
                  </div>
                </TiltCard>
              </ImageWarpFrame>
            ))}
          </div>

        </div>
      </section>

      {/* SILO 03B: FULL-WIDTH LUSION-INSPIRED STAGE — GLOWING RED PARTICLES & FLOWING LIGHT TRAILS */}
      <section
        id="games-spotlight"
        className="relative flex min-h-[640px] items-center overflow-hidden border-y border-hairline bg-[#08070a] py-24 sm:min-h-[700px] sm:py-32"
      >
        <DeferredMount>
          <LuminousTrailCanvas density="dense" />
        </DeferredMount>
        <div className="relative z-10 mx-auto w-full max-w-[1260px] px-[clamp(16px,4vw,48px)]">
          <div className="max-w-[780px]">
            <span className="inline-block rounded-full border border-signal/35 bg-ink/60 px-3.5 py-1 font-mono text-[10.5px] font-semibold tracking-[0.2em] text-signal backdrop-blur-sm">
              BRANDED GAMES · LIVE APPS · DIGITAL STORE
            </span>
            <h2 className="mt-5 font-syne text-[clamp(36px,5.4vw,68px)] font-extrabold leading-[1.02] tracking-[-0.03em] text-bone drop-shadow-[0_6px_32px_rgba(0,0,0,0.75)]">
              Playable brand games &amp; <span className="bg-gradient-to-r from-[#fff6e0] via-[#f6b94c] to-[#ffd98a] bg-clip-text text-transparent drop-shadow-[0_2px_18px_rgba(0,0,0,0.9)]">live products</span> shipped by the studio.
            </h2>
            <p className="mt-5 max-w-[56ch] font-sans text-[16px] leading-[1.7] text-bone/85">
              From Brand Blast custom business games and ShiftSmart driver earnings to Repair3D Pro, LLM Council, and ready-to-use digital kits.
            </p>
            <div className="mt-8 flex flex-wrap gap-3 font-mono text-[11px] font-semibold tracking-[0.12em]">
              <Link
                href="/work#branded-games"
                className="inline-flex min-h-[46px] items-center gap-1.5 rounded-[3px] bg-signal px-6 py-3 text-ink shadow-[0_0_28px_rgba(224,74,58,0.45)] transition-opacity hover:opacity-90"
              >
                EXPLORE BRANDED GAMES
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/work#product-builds"
                className="inline-flex min-h-[46px] items-center gap-1.5 rounded-[3px] border border-white/20 bg-ink/65 px-5 py-3 text-bone backdrop-blur-md transition-colors hover:border-amber hover:text-amber"
              >
                ALL APPS &amp; BUILDS
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/services#digital-products"
                className="inline-flex min-h-[46px] items-center gap-1.5 rounded-[3px] border border-white/15 bg-ink/60 px-5 py-3 text-bone-dim backdrop-blur-md transition-colors hover:border-signal hover:text-bone"
              >
                DIGITAL STORE
              </Link>
            </div>
          </div>

          <div className="mt-14 grid gap-4 border-t border-white/12 pt-7 sm:grid-cols-3">
            <a
              href="https://brand-blast.pages.dev"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between rounded-[6px] border border-white/12 bg-ink/60 px-5 py-4 backdrop-blur-md transition-colors hover:border-signal"
            >
              <div>
                <div className="font-syne text-[16px] font-bold text-bone group-hover:text-signal">Brand Blast</div>
                <div className="mt-0.5 font-sans text-[12.5px] text-bone-dim">Custom playable games for businesses</div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-signal" />
            </a>
            <a
              href="https://shiftsmart.sabelalogic.workers.dev"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between rounded-[6px] border border-white/12 bg-ink/60 px-5 py-4 backdrop-blur-md transition-colors hover:border-amber"
            >
              <div>
                <div className="font-syne text-[16px] font-bold text-bone group-hover:text-amber">ShiftSmart</div>
                <div className="mt-0.5 font-sans text-[12.5px] text-bone-dim">Bolt &amp; e-hailing driver earnings map</div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-amber" />
            </a>
            <Link
              href="/services#digital-products"
              className="group flex items-center justify-between rounded-[6px] border border-white/12 bg-ink/60 px-5 py-4 backdrop-blur-md transition-colors hover:border-signal"
            >
              <div>
                <div className="font-syne text-[16px] font-bold text-bone group-hover:text-signal">Gumroad Store</div>
                <div className="mt-0.5 font-sans text-[12.5px] text-bone-dim">19 templates, playbooks &amp; developer tools</div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-signal" />
            </Link>
          </div>
        </div>
      </section>

      {/* TRANSITION 3: DEPTH-OF-FIELD PARALLAX (DEEP OBSIDIAN -> WARM CHALK) */}
      <DepthOfFieldParallaxBridge direction="dark-to-light" />

      {/* SILO 04: WARM CHALK — DOORWAYS & ROI PROOF (Fraunces + ScrollColourShiftHeading + Deep Teal) */}
      <section className="sl-texture-chalk relative overflow-hidden py-24 sm:py-36">
        <ScrollDriftField variant="stagger-rails" tone="light" />
        <ParallaxLayer speed={-18} className="pointer-events-none absolute -inset-y-12 inset-x-0">
          <DeferredMount>
            <BouncyFlatShapes variant="chalk" />
          </DeferredMount>
        </ParallaxLayer>
        <ParallaxLayer
          speed={24}
          className="pointer-events-none absolute -left-4 bottom-10 select-none font-fraunces text-[180px] font-bold leading-none text-[#0f766e]/[0.06] sm:text-[260px]"
        >
          <span aria-hidden="true">04</span>
        </ParallaxLayer>

        <div className="relative z-10 mx-auto max-w-[1260px] px-[clamp(16px,4vw,48px)]">
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <div className="inline-flex items-center gap-2.5 border-l-2 border-[#0f766e] pl-3 font-mono text-[11px] font-semibold tracking-[0.18em] text-[#0f766e]">
                03 / CHOOSE YOUR ROOM
              </div>
              <ScrollColourShiftHeading
                as="h2"
                text="Every capability, given its own space."
                highlightWord="own"
                fromColor="#0f766e"
                toColor="#c23627"
                className="mt-3 font-fraunces text-[clamp(36px,4.8vw,60px)] font-bold leading-[1.04] tracking-[-0.025em] text-chalk-ink"
              />
            </div>
            <p className="max-w-[38ch] font-display text-[17px] italic leading-[1.68] text-chalk-muted">
              Step directly into our live client showroom, 20-agent blueprint and ZAR pricing, interactive build configurator, or your private project workspace.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {STUDIO_DOORWAYS.map((door, idx) => {
              const Icon = door.icon;
              return (
                <motion.div
                  key={door.href}
                  initial={{ opacity: 0, x: idx % 2 === 0 ? -18 : 18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.55, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Link
                    href={door.href}
                    className="group flex h-full flex-col justify-between rounded-[8px] border border-chalk-hairline bg-chalk-surface/94 p-7 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#0f766e] hover:shadow-[0_20px_44px_rgba(17,16,14,0.1)] sm:p-9"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10.5px] font-medium tracking-[0.16em] text-chalk-muted">
                        {door.index} · {door.eyebrow}
                      </span>
                      <Icon className="h-5 w-5 text-[#0f766e] transition-transform duration-300 group-hover:scale-110" />
                    </div>
                    <div className="mt-7">
                      <h3 className="font-fraunces text-[clamp(24px,2.5vw,32px)] font-bold leading-tight tracking-[-0.02em] text-chalk-ink">
                        {door.title}
                      </h3>
                      <p className="mt-3 font-sans text-[15px] leading-[1.68] text-chalk-muted">
                        {door.summary}
                      </p>
                    </div>
                    <div className="mt-7 inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.14em] text-chalk-ink transition-colors group-hover:text-[#0f766e]">
                      ENTER ROOM
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>

          {/* Compact ROI Proof Preview Strip */}
          <div className="mt-14 rounded-[8px] border border-chalk-hairline bg-chalk-surface/95 p-6 shadow-[0_14px_34px_rgba(17,16,14,0.07)] sm:p-8">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <span className="font-mono text-[10.5px] font-semibold tracking-[0.16em] text-[#0f766e]">
                  PROOF YOU CAN SHOW ON YOUR PHONE
                </span>
                <h3 className="mt-1.5 font-fraunces text-[24px] font-bold text-chalk-ink">
                  Real South African recovery math.
                </h3>
              </div>
              <Link
                href="/systems#roi-proof"
                className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[#0f766e] hover:underline"
              >
                FULL ROI TABLE &amp; 42 DOORS →
              </Link>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {ROI_PROOF_ROWS.map((row) => (
                <div key={row.clientType} className="rounded-[4px] border border-chalk-hairline bg-chalk p-4">
                  <div className="font-fraunces text-[16px] font-bold text-chalk-ink">{row.clientType}</div>
                  <div className="mt-1 font-sans text-[12.5px] text-chalk-muted">{row.recovery}</div>
                  <div className="mt-2 font-mono text-[11.5px] font-semibold text-[#0f766e]">{row.math}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TRANSITION 4: KINETIC LOUVRE BLADES (WARM CHALK -> DEEP OBSIDIAN SOLO ARCHITECT) */}
      <KineticLouvreBridge direction="light-to-dark" />

      {/* SILO 05: DEEP OBSIDIAN — THE SOLO ARCHITECT (Unbounded + GradientSweepHeading + Emerald/Gold + Fluid Ink Wash) */}
      <section className="sl-texture-obsidian relative overflow-hidden border-b border-hairline py-24 sm:py-36">
        <ParallaxLayer speed={-16} className="pointer-events-none absolute -inset-y-12 inset-x-0 opacity-[0.1]">
          <Image
            src="/hero/dragon.webp"
            alt=""
            fill
            loading="lazy"
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/60" />
        </ParallaxLayer>

        <div className="relative z-10 mx-auto max-w-[1220px] px-[clamp(16px,4vw,48px)]">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Portrait Installation */}
            <div className="lg:col-span-5">
              <ParallaxLayer speed={14}>
                <ImageWarpFrame>
                  <div className="group relative mx-auto max-w-[390px]">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -inset-4 rounded-[8px] bg-[radial-gradient(ellipse_at_center,rgba(52,211,153,0.18),rgba(234,179,8,0.1)_55%,transparent_75%)] blur-2xl"
                    />
                    <div className="relative overflow-hidden rounded-[6px] border border-hairline-hover bg-ink-raised p-3 shadow-[0_32px_80px_rgba(0,0,0,0.85)]">
                      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[3px] bg-ink">
                        <Image
                          src="/team/lunga-portrait.webp"
                          alt="Lunga Xhamela — Solo Architect and Founder of SabelaLogic"
                          fill
                          loading="lazy"
                          sizes="(max-width: 1024px) 90vw, 390px"
                          className="object-cover object-[52%_20%] grayscale contrast-[1.15] transition-all duration-700 group-hover:scale-[1.03] group-hover:grayscale-0"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
                      </div>
                      <div className="mt-3 flex items-center justify-between px-1 font-mono text-[10.5px] tracking-[0.16em] text-bone-dim">
                        <span>LUNGA XHAMELA</span>
                        <span className="text-emerald">SOLO ARCHITECT</span>
                      </div>
                    </div>
                  </div>
                </ImageWarpFrame>
              </ParallaxLayer>
            </div>

            {/* Editorial Closing Copy & Direct CTAs */}
            <div className="lg:col-span-7">
              <span className="inline-block rounded-[2px] border border-dashed border-emerald/45 px-3 py-1 font-mono text-[10.5px] tracking-[0.2em] text-emerald">
                04 · THE SOLO ARCHITECT
              </span>
              <GradientSweepHeading
                as="h2"
                text="One architect. Zero translation layer. Direct from brief to launch."
                highlightWord="architect."
                gradient="linear-gradient(110deg, #34d399 0%, #eab308 50%, #e04a3a 100%)"
                className="mt-5 font-unbounded text-[clamp(28px,3.8vw,48px)] font-bold leading-[1.12] tracking-[-0.03em] text-bone"
              />
              <p className="mt-7 max-w-[52ch] font-sans text-[16.5px] leading-[1.82] text-bone-bright/85">
                Sole architect and engineer in Bloemfontein, serving businesses nationwide since 2024. Give me 20 of your missed calls from last week — I will run Missed Call Recovery for 48 hours on Pay-Per-Recovery. If it brings back 5, we talk retainer. If not, you keep the data.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link
                  href="/start-a-build"
                  className="sl-submit inline-flex min-h-[48px] items-center gap-2.5 rounded-[2px] bg-signal px-7 py-3.5 font-mono text-[12px] font-semibold tracking-[0.12em] text-ink"
                >
                  START A BUILD
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center gap-2.5 rounded-[2px] border border-emerald/40 bg-ink-raised/80 px-6 py-3.5 font-mono text-[12px] tracking-[0.12em] text-bone transition-colors hover:border-emerald hover:text-emerald"
                >
                  <MessageCircle className="h-4 w-4" />
                  WHATSAPP DIRECTLY
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      </div>
    </>
  );
}
