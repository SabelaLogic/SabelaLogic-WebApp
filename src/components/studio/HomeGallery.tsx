"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Layers, Sparkles, Compass, ShieldCheck } from "lucide-react";
import { HERO_STATS } from "@/lib/data/site-content";
import { SHOWROOM_CLIENTS } from "@/lib/data/studio-catalog";
import { TypedOutcome } from "@/components/studio/TypedOutcome";
import { TiltCard } from "@/components/studio/TiltCard";
import { GenerativeFieldCanvas } from "@/components/studio/GenerativeFieldCanvas";
import {
  AtmosphericDissolveBridge,
  HoneycombHexLiftBridge,
  DepthOfFieldParallaxBridge,
  KineticLouvreBridge,
} from "@/components/transitions/SiloBridges";

const ShaderPortraitCanvas = dynamic(
  () => import("@/components/studio/ShaderPortraitCanvas").then((m) => m.ShaderPortraitCanvas),
  { ssr: false },
);

const SculpturalStage3D = dynamic(
  () => import("@/components/studio/SculpturalStage3D").then((m) => m.SculpturalStage3D),
  { ssr: false },
);

const STUDIO_DOORWAYS = [
  {
    index: "01",
    href: "/work",
    eyebrow: "CLIENT SHOWROOM",
    title: "Live Work & Outcomes",
    summary: "Explore real South African businesses running on custom sites, booking flows, and digital platforms.",
    icon: Compass,
  },
  {
    index: "02",
    href: "/systems",
    eyebrow: "CAPABILITIES & ZAR PRICING",
    title: "The Five System Engines",
    summary: "Capture, Convert, Deliver, Collect, Retain — transparent scopes and turnaround times in Rands.",
    icon: Layers,
  },
  {
    index: "03",
    href: "/start-a-build",
    eyebrow: "INTERACTIVE BUILD LAB",
    title: "Configure Your System",
    summary: "Toggle modules, preview your live ZAR estimate and timeline, and lock your build slot in minutes.",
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

  const featuredClients = SHOWROOM_CLIENTS.slice(0, 3);

  return (
    <>
      {/* ROOM 01: DARK — LIVING SHADER PORTRAIT */}
      <section
        aria-label="Sabela Logic Studio Introduction"
        onPointerEnter={() => setShaderHovered(true)}
        onPointerLeave={() => setShaderHovered(false)}
        className="relative flex min-h-[calc(100svh-62px)] items-center overflow-hidden bg-ink pb-28 pt-16 sm:py-24"
      >
        <ShaderPortraitCanvas hovered={shaderHovered} secondaryIndex={plateIdx} />

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/20 sm:via-ink/25 sm:to-transparent" />

        <div className="relative z-10 mx-auto w-full max-w-[1360px] px-[clamp(16px,4vw,48px)]">
          <div className="max-w-[650px]">
            <motion.div
              initial={{ opacity: 0, x: -18 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-bone/15 bg-ink/65 px-4 py-1.5 font-mono text-[10.5px] tracking-[0.18em] text-bone-bright backdrop-blur-md"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-signal shadow-[0_0_10px_#e04a3a]" />
              BLOEMFONTEIN · SOUTH AFRICA
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-[clamp(44px,6.4vw,86px)] font-normal leading-[1.01] tracking-[-0.025em] text-bone"
            >
              Bespoke digital systems for{" "}
              <span className="block min-h-[1.12em]">
                <TypedOutcome />
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 max-w-[46ch] font-sans text-[16.5px] leading-[1.7] text-bone-bright/90"
            >
              Websites, web applications, and business automation crafted end-to-end by one studio — built to look unforgettable and bring in work while you sleep.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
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
            </motion.div>
          </div>
        </div>
      </section>

      {/* TRANSITION 1: ATMOSPHERIC DISSOLVE (DARK -> WARM CHALK) */}
      <AtmosphericDissolveBridge direction="dark-to-light" />

      {/* ROOM 02: WARM LIGHT — AIRY MINIMALIST MANIFESTO & METRICS */}
      <section className="sl-texture-chalk py-24 sm:py-36">
        <div className="mx-auto max-w-[1260px] px-[clamp(16px,4vw,48px)]">
          <div className="grid gap-14 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <span className="font-mono text-[11px] font-medium tracking-[0.18em] text-chalk-signal">
                01 / THE STUDIO STANDARD
              </span>
              <motion.h2
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="mt-5 font-display text-[clamp(34px,4.8vw,62px)] font-normal leading-[1.08] tracking-[-0.02em] text-chalk-ink"
              >
                Quiet precision on the surface. Relentless utility underneath.
              </motion.h2>
            </div>
            <motion.p
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="font-sans text-[16.5px] leading-[1.75] text-chalk-muted lg:col-span-5"
            >
              Most business websites talk too much and do too little. We strip away the noise, elevate your visual presence, and wire real South African bookings, payments, and client portals straight into the work.
            </motion.p>
          </div>

          <div className="mt-20 grid grid-cols-2 gap-6 border-t border-chalk-hairline pt-12 lg:grid-cols-4 lg:gap-10">
            {HERO_STATS.map((stat, idx) => (
              <motion.div
                key={stat.k}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.65, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col border-l border-chalk-hairline pl-5 sm:pl-6"
                style={{ marginTop: idx % 2 === 1 ? 18 : 0 }}
              >
                <span className="font-display text-[clamp(44px,5.2vw,68px)] font-normal leading-none tracking-[-0.03em] text-chalk-ink">
                  {stat.v}
                </span>
                <span className="mt-3 font-mono text-[10.5px] font-medium leading-[1.55] tracking-[0.14em] text-chalk-muted">
                  {stat.k}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TRANSITION 2: 3D HONEYCOMB HEX-TILE LIFT (WARM CHALK -> DEEP OBSIDIAN) */}
      <HoneycombHexLiftBridge direction="light-to-dark" />

      {/* ROOM 03: DEEP DARK — DRAMATIC SCULPTURAL 3D & FEATURED BUILDS */}
      <section className="sl-texture-obsidian overflow-hidden py-24 sm:py-36">
        <GenerativeFieldCanvas />
        <div className="relative z-10 mx-auto max-w-[1320px] px-[clamp(16px,4vw,48px)]">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="font-mono text-[11px] tracking-[0.18em] text-amber">
                02 / SCULPTURAL DIGITAL CRAFT
              </span>
              <h2 className="mt-4 font-display text-[clamp(36px,4.8vw,60px)] font-normal leading-[1.06] tracking-[-0.02em] text-bone">
                Built to feel like a flagship, not a template.
              </h2>
              <p className="mt-6 max-w-[46ch] font-sans text-[16px] leading-[1.75] text-bone-dim">
                Every client build pairs unmistakable visual drama with fast mobile execution — from lending calculators and salon lookbooks to live repair triage and automated WhatsApp intake.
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
                  EXPLORE SYSTEMS
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <SculpturalStage3D />
            </div>
          </div>

          {/* 3 Featured Client Showcase Cards with Vanilla Tilt Glare */}
          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {featuredClients.map((client) => (
              <TiltCard
                key={client.id}
                className="group flex h-full flex-col overflow-hidden rounded-[4px] border border-hairline bg-ink-raised/90 transition-colors hover:border-hairline-hover"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-hairline bg-ink">
                  <Image
                    src={client.desktopImage}
                    alt={client.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between gap-2 font-mono text-[10px] tracking-[0.16em] text-grey">
                    <span>{client.category.toUpperCase()}</span>
                    <span>{client.year}</span>
                  </div>
                  <h3 className="mt-3 font-display text-[24px] font-normal leading-tight text-bone">
                    {client.name}
                  </h3>
                  <p className="mt-2.5 flex-1 font-sans text-[14px] leading-[1.65] text-bone-dim">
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
                      DETAILS →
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

      {/* ROOM 04: WARM LIGHT — ARCHITECTURAL CATEGORY DOORWAYS */}
      <section className="sl-texture-chalk py-24 sm:py-32">
        <div className="mx-auto max-w-[1260px] px-[clamp(16px,4vw,48px)]">
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="font-mono text-[11px] font-medium tracking-[0.18em] text-chalk-signal">
                03 / CHOOSE YOUR ROOM
              </span>
              <h2 className="mt-3 font-display text-[clamp(32px,4.2vw,52px)] font-normal leading-[1.08] tracking-[-0.02em] text-chalk-ink">
                Every capability, given its own space.
              </h2>
            </div>
            <p className="max-w-[38ch] font-sans text-[15.5px] leading-[1.7] text-chalk-muted">
              Step directly into our live client showroom, transparent ZAR pricing, interactive build configurator, or your private project workspace.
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
                  transition={{ duration: 0.65, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Link
                    href={door.href}
                    className="group flex h-full flex-col justify-between rounded-[4px] border border-chalk-hairline bg-chalk-surface/90 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-chalk-ink hover:shadow-[0_18px_40px_rgba(17,16,14,0.08)] sm:p-9"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10.5px] font-medium tracking-[0.16em] text-chalk-muted">
                        {door.index} · {door.eyebrow}
                      </span>
                      <Icon className="h-5 w-5 text-chalk-signal transition-transform duration-300 group-hover:scale-110" />
                    </div>
                    <div className="mt-7">
                      <h3 className="font-display text-[clamp(24px,2.5vw,32px)] font-normal leading-tight text-chalk-ink">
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
        </div>
      </section>

      {/* TRANSITION 4: KINETIC LOUVRE BLADES (WARM CHALK -> DARK FOOTER) */}
      <KineticLouvreBridge direction="light-to-dark" />
    </>
  );
}
