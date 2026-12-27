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
import { SculpturalStage3D } from "@/components/studio/SculpturalStage3D";
import { TypedOutcome } from "@/components/studio/TypedOutcome";
import { TiltCard } from "@/components/studio/TiltCard";
import { GenerativeFieldCanvas } from "@/components/studio/GenerativeFieldCanvas";
import { DeviceMockupStage } from "@/components/studio/DeviceMockupStage";
import { BouncyFlatShapes } from "@/components/studio/BouncyFlatShapes";
import { SplitHeadline, ParallaxLayer } from "@/components/studio/MotionPrimitives";
import {
  PerspectiveSplitFlip,
  ElasticBounceHeading,
  CinematicMaskLine,
} from "@/components/studio/KineticTypography";
import {
  AtmosphericDissolveBridge,
  HoneycombHexLiftBridge,
  DepthOfFieldParallaxBridge,
  KineticLouvreBridge,
} from "@/components/transitions/SiloBridges";

const STUDIO_DOORWAYS = [
  {
    index: "01",
    href: "/work",
    eyebrow: "CLIENT SHOWROOM & ARCHIVE",
    title: "Live Work, Case Systems & Builds",
    summary: "Explore live South African client sites, Harvey Road auto intake, Journey Visualizer, and our full engineering archive.",
    icon: Compass,
  },
  {
    index: "02",
    href: "/systems",
    eyebrow: "20 AI AGENTS & 42 DOORS",
    title: "Foundation First & 20 Automations",
    summary: "Fix the 5 revenue leaks, inspect all 20 specialist agents across 5 phases, and review transparent ZAR models.",
    icon: Layers,
  },
  {
    index: "03",
    href: "/start-a-build",
    eyebrow: "BUILD YOUR ONE & CONFIGURATOR",
    title: "Configure Your System",
    summary: "Pick your business type to see your #1 starting agent, then build your custom ZAR quote and lock your slot.",
    icon: Sparkles,
  },
  {
    index: "04",
    href: "/portal",
    eyebrow: "CLIENT WORKSPACE",
    title: "Track Your Project",
    summary: "Private client portal for brand uploads, live previews, milestone sign-offs, and invoices.",
    icon: ShieldCheck,
  },
];

export function HomeGallery() {
  const [shaderHovered, setShaderHovered] = useState(false);
  const [plateIdx, setPlateIdx] = useState(0);

  // Show all four live South African client sites on the homepage, including SMTD PC Solution
  const featuredClients = SHOWROOM_CLIENTS;
  const waLink = "https://wa.me/" + CONTACT.whatsappNumber.replace(/[^0-9]/g, "");

  return (
    <>
      {/* ROOM 01: DARK — LIVING PORTRAIT HERO (Newsreader + SplitHeadline) */}
      <section
        aria-label="Sabela Logic Studio Introduction"
        onPointerEnter={() => setShaderHovered(true)}
        onPointerLeave={() => setShaderHovered(false)}
        className="relative flex min-h-[calc(100svh-62px)] items-center overflow-hidden bg-ink pb-24 pt-16 sm:py-24"
      >
        <ShaderPortraitCanvas hovered={shaderHovered} secondaryIndex={plateIdx} />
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
              highlightWord="revenue."
              highlightClass="text-amber italic"
              className="font-display text-[clamp(38px,5.8vw,78px)] font-normal leading-[1.03] tracking-[-0.025em] text-bone"
            />

            <p className="mt-5 font-mono text-[12px] tracking-[0.12em] text-amber sm:text-[13px]">
              BUILT FOR{" "}
              <span className="text-bone">
                <TypedOutcome />
              </span>
            </p>

            <p className="mt-5 max-w-[50ch] font-sans text-[16px] leading-[1.72] text-bone-bright/90">
              Custom websites, web applications, and 20-agent WhatsApp automation infrastructure crafted in Bloemfontein for South African businesses — foundation first, then build.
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
                className="inline-flex min-h-[48px] items-center gap-2.5 rounded-[2px] border border-bone/25 bg-ink/55 px-7 py-3.5 font-mono text-[12px] tracking-[0.12em] text-bone backdrop-blur-md transition-colors hover:border-bone hover:bg-bone hover:text-ink"
              >
                EXPLORE WORK
              </Link>
              <button
                type="button"
                onClick={() => {
                  setShaderHovered((v) => !v);
                  if (shaderHovered) setPlateIdx((i) => (i + 1) % 3);
                }}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-bone/15 bg-ink/50 px-4 py-2 font-mono text-[10.5px] tracking-[0.14em] text-bone-dim backdrop-blur-md transition-colors hover:border-amber/60 hover:text-bone"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-amber" />
                {shaderHovered ? "PORTRAIT VIEW" : "SHIFT CANVAS"}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* TRANSITION 1: ATMOSPHERIC DISSOLVE (DARK -> WARM CHALK) */}
      <AtmosphericDissolveBridge direction="dark-to-light" />

      {/* ROOM 02: WARM CHALK — FOUNDATION FIRST & 5 LEAKS (Syne Display + GSAP ParallaxLayer + SplitHeadline) */}
      <section className="sl-texture-chalk relative overflow-hidden py-24 sm:py-36">
        <ParallaxLayer
          speed={-24}
          className="pointer-events-none absolute -inset-y-20 inset-x-0 opacity-[0.1] mix-blend-multiply"
        >
          <Image
            src="/hero/bg-2.webp"
            alt=""
            fill
            loading="lazy"
            sizes="100vw"
            className="object-cover object-center grayscale contrast-125"
          />
        </ParallaxLayer>

        <div className="relative z-10 mx-auto max-w-[1260px] px-[clamp(16px,4vw,48px)]">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <span className="font-mono text-[11px] font-semibold tracking-[0.18em] text-chalk-signal">
                01 / FOUNDATION FIRST. THEN BUILD.
              </span>
              <SplitHeadline
                as="h2"
                text="Fix the five leaks before layering automation."
                highlightWord="five"
                highlightClass="text-chalk-signal"
                className="mt-5 font-syne text-[clamp(32px,4.5vw,56px)] font-bold leading-[1.06] tracking-[-0.03em] text-chalk-ink"
              />
            </div>
            <p className="font-sans text-[16px] leading-[1.78] text-chalk-muted lg:col-span-5">
              Most agencies sell you another app. We fix the five places South African businesses quietly lose money — missed calls, slow WhatsApp replies, no-shows, late invoices, and zero follow-up — then wire 20 specialist agents on top.
            </p>
          </div>

          {/* 4 Portfolio Metrics */}
          <div className="mt-16 grid grid-cols-2 gap-6 border-t border-chalk-hairline pt-10 lg:grid-cols-4 lg:gap-10">
            {PORTFOLIO_METRICS.map((stat, idx) => (
              <div
                key={stat.label}
                className="flex flex-col border-l-2 border-chalk-ink/25 pl-5 sm:pl-6"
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
                className="rounded-[6px] border border-chalk-hairline bg-chalk-surface/92 p-4 shadow-[0_8px_24px_rgba(17,16,14,0.06)]"
              >
                <div className="font-mono text-[10px] font-semibold tracking-[0.14em] text-chalk-signal">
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
        </div>
      </section>

      {/* TRANSITION 2: 3D HONEYCOMB HEX-TILE LIFT (WARM CHALK -> DEEP OBSIDIAN) */}
      <HoneycombHexLiftBridge direction="light-to-dark" />

      {/* ROOM 03: DEEP DARK — ARCHITECTURAL LINEWORK & ALL 4 LIVE CLIENT SHOWCASE MOCKUPS (Cormorant Garamond) */}
      <section className="sl-texture-obsidian relative overflow-hidden py-24 sm:py-36">
        <ParallaxLayer speed={-18} className="pointer-events-none absolute -inset-y-16 inset-x-0 opacity-[0.15]">
          <Image
            src="/hero/bg-3.webp"
            alt=""
            fill
            loading="lazy"
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/60 to-ink" />
        </ParallaxLayer>

        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-10 overflow-hidden opacity-[0.045]">
          <div className="sl-gallery-marquee font-cormorant text-[92px] italic tracking-[0.04em] text-bone">
            <span className="pr-14">BESPOKE SYSTEMS · LIVE CLIENT PLATFORMS · SOUTH AFRICAN CRAFT ·</span>
            <span className="pr-14">BESPOKE SYSTEMS · LIVE CLIENT PLATFORMS · SOUTH AFRICAN CRAFT ·</span>
          </div>
        </div>

        <GenerativeFieldCanvas />
        <div className="relative z-10 mx-auto max-w-[1340px] px-[clamp(16px,4vw,48px)]">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="font-mono text-[11px] tracking-[0.18em] text-amber">
                02 / ARCHITECTURAL DIGITAL CRAFT
              </span>
              <h2 className="mt-4 font-cormorant text-[clamp(42px,5.6vw,74px)] font-medium italic leading-[1.01] tracking-[-0.015em] text-bone">
                <PerspectiveSplitFlip
                  lines={["Built to feel like a", "flagship, not a template."]}
                />
              </h2>
              <p className="mt-6 max-w-[46ch] font-sans text-[16px] leading-[1.75] text-bone-bright/85">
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

          {/* All 4 Live Client Showcase Cards (Ixololwethu, After 8, Ponza, SMTD PC Solution) */}
          <div className="mt-16 grid gap-7 md:grid-cols-2">
            {featuredClients.map((client) => (
              <TiltCard
                key={client.id}
                maxTilt={6}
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
            ))}
          </div>
        </div>
      </section>

      {/* TRANSITION 3: DEPTH-OF-FIELD PARALLAX (DEEP OBSIDIAN -> WARM CHALK) */}
      <DepthOfFieldParallaxBridge direction="dark-to-light" />

      {/* ROOM 04: WARM CHALK — MODERNIST DOORWAYS + ROI PROOF PREVIEW (Bricolage Grotesque + ElasticBounceHeading) */}
      <section className="sl-texture-chalk relative overflow-hidden py-24 sm:py-36">
        <BouncyFlatShapes variant="chalk" />
        <div className="relative z-10 mx-auto max-w-[1260px] px-[clamp(16px,4vw,48px)]">
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="font-mono text-[11px] font-semibold tracking-[0.18em] text-chalk-signal">
                03 / CHOOSE YOUR ROOM
              </span>
              <h2 className="mt-3 font-bricolage text-[clamp(34px,4.5vw,56px)] font-bold leading-[1.05] tracking-[-0.03em] text-chalk-ink">
                <ElasticBounceHeading text="Every capability, given its own space." />
              </h2>
            </div>
            <p className="max-w-[38ch] font-sans text-[15.5px] leading-[1.7] text-chalk-muted">
              Step directly into our live client showroom, 20-agent blueprint and ZAR pricing, interactive build configurator, or your private project workspace.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {STUDIO_DOORWAYS.map((door, idx) => {
              const Icon = door.icon;
              return (
                <motion.div
                  key={door.href}
                  initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.6, delay: idx * 0.07, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Link
                    href={door.href}
                    className="group flex h-full flex-col justify-between rounded-[8px] border border-chalk-hairline bg-chalk-surface/94 p-7 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-chalk-ink hover:shadow-[0_20px_44px_rgba(17,16,14,0.1)] sm:p-9"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10.5px] font-medium tracking-[0.16em] text-chalk-muted">
                        {door.index} · {door.eyebrow}
                      </span>
                      <Icon className="h-5 w-5 text-chalk-signal transition-transform duration-300 group-hover:scale-110" />
                    </div>
                    <div className="mt-7">
                      <h3 className="font-bricolage text-[clamp(24px,2.5vw,32px)] font-bold leading-tight tracking-[-0.02em] text-chalk-ink">
                        {door.title}
                      </h3>
                      <p className="mt-3 font-sans text-[15px] leading-[1.68] text-chalk-muted">
                        {door.summary}
                      </p>
                    </div>
                    <div className="mt-7 inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.14em] text-chalk-ink transition-colors group-hover:text-chalk-signal">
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
                <span className="font-mono text-[10.5px] font-semibold tracking-[0.16em] text-chalk-signal">
                  PROOF YOU CAN SHOW ON YOUR PHONE
                </span>
                <h3 className="mt-1.5 font-bricolage text-[24px] font-bold text-chalk-ink">
                  Real South African recovery math.
                </h3>
              </div>
              <Link
                href="/systems#roi-proof"
                className="font-mono text-[11px] font-semibold tracking-[0.12em] text-chalk-signal hover:underline"
              >
                FULL ROI TABLE & 42 DOORS →
              </Link>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {ROI_PROOF_ROWS.map((row) => (
                <div key={row.clientType} className="rounded-[4px] border border-chalk-hairline bg-chalk p-4">
                  <div className="font-bricolage text-[15px] font-bold text-chalk-ink">{row.clientType}</div>
                  <div className="mt-1 font-sans text-[12.5px] text-chalk-muted">{row.recovery}</div>
                  <div className="mt-2 font-mono text-[11.5px] font-semibold text-chalk-signal">{row.math}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TRANSITION 4: KINETIC LOUVRE BLADES (WARM CHALK -> DEEP OBSIDIAN SOLO ARCHITECT) */}
      <KineticLouvreBridge direction="light-to-dark" />

      {/* ROOM 05: DEEP DARK — THE SOLO ARCHITECT SIGNATURE PORTRAIT CLOSING SILO (Space Grotesk + CinematicMaskLine + /team/lunga-portrait.webp) */}
      <section className="sl-texture-obsidian relative overflow-hidden border-b border-hairline py-24 sm:py-36">
        <ParallaxLayer speed={-14} className="pointer-events-none absolute -inset-y-12 inset-x-0 opacity-[0.1]">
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
              <div className="group relative mx-auto max-w-[390px]">
                <div aria-hidden="true" className="pointer-events-none absolute -inset-4 rounded-[8px] bg-[radial-gradient(ellipse_at_center,rgba(224,74,58,0.22),rgba(242,169,59,0.1)_55%,transparent_75%)] blur-2xl" />
                <div className="relative overflow-hidden rounded-[6px] border border-hairline-hover bg-ink-raised p-3 shadow-[0_32px_80px_rgba(0,0,0,0.85)]">
                  <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[3px] bg-ink">
                    <Image
                      src="/team/lunga-portrait.webp"
                      alt="Lunga Xhamela — Solo Architect and Founder of Sabela Logic"
                      fill
                      loading="lazy"
                      sizes="(max-width: 1024px) 90vw, 390px"
                      className="object-cover object-[52%_20%] grayscale contrast-[1.15] transition-all duration-700 group-hover:scale-[1.03] group-hover:grayscale-0"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
                  </div>
                  <div className="mt-3 flex items-center justify-between px-1 font-mono text-[10.5px] tracking-[0.16em] text-bone-dim">
                    <span>LUNGA XHAMELA</span>
                    <span className="text-amber">SOLO ARCHITECT</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Editorial Closing Copy & Direct CTAs */}
            <div className="lg:col-span-7">
              <span className="font-mono text-[11px] tracking-[0.2em] text-signal">
                04 / THE SOLO ARCHITECT
              </span>
              <h2 className="mt-4 font-space text-[clamp(32px,4.5vw,56px)] font-bold leading-[1.06] tracking-[-0.03em] text-bone">
                <CinematicMaskLine
                  lines={["One architect.", "Zero translation layer.", "Direct from brief to launch."]}
                />
              </h2>
              <p className="mt-7 max-w-[52ch] font-sans text-[16.5px] leading-[1.8] text-bone-bright/85">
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
                  className="inline-flex min-h-[48px] items-center gap-2.5 rounded-[2px] border border-bone/25 bg-ink-raised/80 px-6 py-3.5 font-mono text-[12px] tracking-[0.12em] text-bone transition-colors hover:border-amber hover:text-amber"
                >
                  <MessageCircle className="h-4 w-4" />
                  WHATSAPP DIRECTLY
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
