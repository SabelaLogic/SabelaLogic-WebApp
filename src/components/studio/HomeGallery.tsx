"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Layers, Sparkles, Compass, ShieldCheck, MessageCircle } from "lucide-react";
import { CONTACT, HERO_STATS } from "@/lib/data/site-content";
import { SHOWROOM_CLIENTS } from "@/lib/data/studio-catalog";
import { TypedOutcome } from "@/components/studio/TypedOutcome";
import { TiltCard } from "@/components/studio/TiltCard";
import { GenerativeFieldCanvas } from "@/components/studio/GenerativeFieldCanvas";
import { DeviceMockupStage } from "@/components/studio/DeviceMockupStage";
import { BouncyFlatShapes } from "@/components/studio/BouncyFlatShapes";
import {
  WordLiftReveal,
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
  const manifestoRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress: manifestoProgress } = useScroll({ target: manifestoRef, offset: ["start end", "end start"] });
  const bgParallaxY = useTransform(manifestoProgress, [0, 1], [-45, 45]);

  const featuredClients = SHOWROOM_CLIENTS.slice(0, 3);
  const waLink = "https://wa.me/" + CONTACT.whatsappNumber.replace(/[^0-9]/g, "");

  return (
    <>
      {/* ROOM 01: DARK — LIVING SHADER PORTRAIT (Newsreader Anchor Voice) */}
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

      {/* ROOM 02: WARM CHALK — ARCHITECTURAL MANIFESTO (Syne Display + Large Atmospheric Parallax Image + WordLiftReveal) */}
      <section ref={manifestoRef} className="sl-texture-chalk relative overflow-hidden py-24 sm:py-36">
        {/* Large atmospheric full-bleed background image in subtle gallery multiply wash */}
        <motion.div
          aria-hidden="true"
          style={{ y: bgParallaxY }}
          className="pointer-events-none absolute -inset-y-16 inset-x-0 opacity-[0.11] mix-blend-multiply"
        >
          <Image
            src="/hero/bg-2.webp"
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-center grayscale contrast-125"
          />
        </motion.div>

        <div className="relative z-10 mx-auto max-w-[1260px] px-[clamp(16px,4vw,48px)]">
          <div className="grid gap-14 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <span className="font-mono text-[11px] font-semibold tracking-[0.18em] text-chalk-signal">
                01 / THE STUDIO STANDARD
              </span>
              <h2 className="mt-5 font-syne text-[clamp(32px,4.5vw,58px)] font-bold leading-[1.06] tracking-[-0.03em] text-chalk-ink">
                <WordLiftReveal
                  text="Quiet precision on the surface. Relentless utility underneath."
                  highlightWord="Relentless"
                />
              </h2>
            </div>
            <motion.p
              initial={{ opacity: 0, x: 28 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.85, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="font-sans text-[16.5px] leading-[1.78] text-chalk-muted lg:col-span-5"
            >
              Most business websites talk too much and do too little. We strip away the noise, elevate your visual presence, and wire real South African bookings, payments, and client portals straight into the work.
            </motion.p>
          </div>

          <div className="mt-20 grid grid-cols-2 gap-6 border-t border-chalk-hairline pt-12 lg:grid-cols-4 lg:gap-10">
            {HERO_STATS.map((stat, idx) => (
              <motion.div
                key={stat.k}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.68, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col border-l-2 border-chalk-ink/20 pl-5 sm:pl-6"
                style={{ marginTop: idx % 2 === 1 ? 18 : 0 }}
              >
                <span className="font-syne text-[clamp(42px,5vw,66px)] font-extrabold leading-none tracking-[-0.04em] text-chalk-ink">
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

      {/* ROOM 03: DEEP DARK — SCULPTURAL LINEWORK & DEVICE MOCKUP SHOWCASE (Cormorant Garamond + Large /hero/bg-3.webp + Wireframe 3D + DeviceMockupStage) */}
      <section className="sl-texture-obsidian relative overflow-hidden py-24 sm:py-36">
        {/* Large atmospheric full-bleed artwork behind the dark room */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[0.17]">
          <Image
            src="/hero/bg-3.webp"
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/60 to-ink" />
        </div>

        {/* Slow opposing editorial gallery marquee ribbon in the background */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-10 overflow-hidden opacity-[0.045]">
          <div className="sl-gallery-marquee font-cormorant text-[96px] italic tracking-[0.04em] text-bone">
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
                Every client build pairs unmistakable visual drama with crisp desktop and mobile execution — from lending calculators and salon lookbooks to live repair triage and automated WhatsApp intake.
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

          {/* 3 Featured Client Showcase Cards in Laptop + Mobile Device Mockups with Deep Shadows */}
          <div className="mt-16 grid gap-7 md:grid-cols-3">
            {featuredClients.map((client) => (
              <TiltCard
                key={client.id}
                maxTilt={7}
                className="group flex h-full flex-col overflow-hidden rounded-[6px] border border-hairline bg-ink-raised/95 shadow-[0_24px_56px_rgba(0,0,0,0.65)] transition-colors hover:border-hairline-hover"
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
                    <span>{client.year}</span>
                  </div>
                  <h3 className="mt-3 font-cormorant text-[30px] font-semibold leading-tight text-bone">
                    {client.name}
                  </h3>
                  <p className="mt-2 flex-1 font-sans text-[14px] leading-[1.65] text-bone-dim">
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

      {/* ROOM 04: WARM CHALK — MODERNIST DOORWAYS + BOUNCY STRETCHY FLAT SHAPES (Bricolage Grotesque + ElasticBounceHeading) */}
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
              Step directly into our live client showroom, transparent ZAR pricing, interactive build configurator, or your private project workspace.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {STUDIO_DOORWAYS.map((door, idx) => {
              const Icon = door.icon;
              return (
                <motion.div
                  key={door.href}
                  initial={{ opacity: 0, x: idx % 2 === 0 ? -24 : 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.65, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Link
                    href={door.href}
                    className="group flex h-full flex-col justify-between rounded-[8px] border border-chalk-hairline bg-chalk-surface/92 p-7 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-chalk-ink hover:shadow-[0_20px_44px_rgba(17,16,14,0.1)] sm:p-9"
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
        </div>
      </section>

      {/* TRANSITION 4: KINETIC LOUVRE BLADES (WARM CHALK -> DEEP OBSIDIAN SOLO ARCHITECT) */}
      <KineticLouvreBridge direction="light-to-dark" />

      {/* ROOM 05: DEEP DARK — THE SOLO ARCHITECT SIGNATURE PORTRAIT CLOSING SILO (Space Grotesk + CinematicMaskLine + /team/lunga-portrait.webp) */}
      <section className="sl-texture-obsidian relative overflow-hidden border-b border-hairline py-24 sm:py-36">
        {/* Subtle atmospheric emblem backdrop */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[0.1]">
          <Image
            src="/hero/dragon.webp"
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/60" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1220px] px-[clamp(16px,4vw,48px)]">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Portrait Installation */}
            <div className="lg:col-span-5">
              <motion.div
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                className="group relative mx-auto max-w-[390px]"
              >
                {/* Warm crimson & amber halo shadow behind portrait */}
                <div aria-hidden="true" className="pointer-events-none absolute -inset-4 rounded-[8px] bg-[radial-gradient(ellipse_at_center,rgba(224,74,58,0.22),rgba(242,169,59,0.1)_55%,transparent_75%)] blur-2xl" />
                <div className="relative overflow-hidden rounded-[6px] border border-hairline-hover bg-ink-raised p-3 shadow-[0_32px_80px_rgba(0,0,0,0.85)]">
                  <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[3px] bg-ink">
                    <Image
                      src="/team/lunga-portrait.webp"
                      alt="Lunga Xhamela — Solo Architect and Founder of Sabela Logic"
                      fill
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
              </motion.div>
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
                Sole architect and engineer. You brief me, I build it, I hand it over — no account layer in between, no work passed to someone you haven’t met. Every build is owned outright by you on final payment.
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
