"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import {
  SA_SPECIALTIES,
  SERVICES,
  SLA,
  SYSTEM_ENGINES,
  type SystemEngine,
} from "@/lib/data/studio-catalog";
import type { ServiceItem } from "@/lib/types";
import { GenerativeFieldCanvas } from "@/components/studio/GenerativeFieldCanvas";
import { TiltCard } from "@/components/studio/TiltCard";
import { BouncyFlatShapes } from "@/components/studio/BouncyFlatShapes";
import { WordLiftReveal, ElasticBounceHeading, CinematicMaskLine } from "@/components/studio/KineticTypography";
import {
  AtmosphericDissolveBridge,
  DepthOfFieldParallaxBridge,
  HoneycombHexLiftBridge,
  KineticLouvreBridge,
} from "@/components/transitions/SiloBridges";

const CrystalArtifact3D = dynamic(
  () => import("@/components/studio/CrystalArtifact3D").then((m) => m.CrystalArtifact3D),
  { ssr: false },
);

export function SystemsStudio() {
  const [engines, setEngines] = useState<SystemEngine[]>(SYSTEM_ENGINES);
  const [tiers, setTiers] = useState<ServiceItem[]>(SERVICES);

  useEffect(() => {
    let active = true;
    fetch("/svc/systems")
      .then((r) => (r.ok ? (r.json() as Promise<{ engines?: SystemEngine[]; tiers?: ServiceItem[] }>) : null))
      .then((data) => {
        if (!active || !data) return;
        if (Array.isArray(data.engines) && data.engines.length > 0) setEngines(data.engines);
        if (Array.isArray(data.tiers) && data.tiers.length > 0) setTiers(data.tiers);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  return (
    <>
      {/* ROOM 01: DARK — STUDIO CAPABILITIES MANIFESTO (Syne Display + Wireframe CAD 3D Artifact) */}
      <section className="sl-texture-obsidian relative overflow-hidden pb-24 pt-20 sm:pb-32 sm:pt-28">
        <GenerativeFieldCanvas />
        <div className="relative z-10 mx-auto max-w-[1280px] px-[clamp(16px,4vw,48px)]">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="font-mono text-[11px] tracking-[0.18em] text-signal">
                SYSTEMS & CAPABILITIES · BLOEMFONTEIN TO NATIONWIDE
              </span>
              <h1 className="mt-4 font-syne text-[clamp(36px,5.2vw,66px)] font-bold leading-[1.04] tracking-[-0.03em] text-bone">
                <CinematicMaskLine lines={["Five connected engines", "that run your business."]} />
              </h1>
              <p className="mt-6 max-w-[52ch] font-sans text-[16.5px] leading-[1.75] text-bone-dim">
                From first impression to paid invoice and repeat booking — every SabelaLogic build is structured around measurable commercial outcomes and transparent ZAR pricing.
              </p>
              <div className="mt-9 flex flex-wrap gap-4">
                <Link
                  href="/start-a-build"
                  className="sl-submit inline-flex min-h-[48px] items-center gap-2 rounded-[2px] bg-signal px-7 py-3.5 font-mono text-[12px] font-semibold tracking-[0.12em] text-ink"
                >
                  OPEN BUILD CONFIGURATOR
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/work"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-[2px] border border-hairline-hover px-7 py-3.5 font-mono text-[12px] tracking-[0.12em] text-bone-bright transition-colors hover:border-bone hover:text-bone"
                >
                  SEE LIVE EXAMPLES
                </Link>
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

      {/* ROOM 02: WARM CHALK — THE FIVE SYSTEM ENGINES (Bricolage Grotesque + BouncyFlatShapes) */}
      <section className="sl-texture-chalk relative overflow-hidden py-24 sm:py-32">
        <BouncyFlatShapes variant="chalk" />
        <div className="relative z-10 mx-auto max-w-[1260px] px-[clamp(16px,4vw,48px)]">
          <div className="mb-14 max-w-[660px]">
            <span className="font-mono text-[11px] font-semibold tracking-[0.18em] text-chalk-signal">
              01 / THE FIVE ENGINES
            </span>
            <h2 className="mt-3 font-bricolage text-[clamp(32px,4.4vw,54px)] font-bold leading-[1.06] tracking-[-0.03em] text-chalk-ink">
              <ElasticBounceHeading text="Start with one layer, or connect the whole loop." />
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {engines.map((eng, idx) => (
              <motion.article
                key={eng.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.55, delay: idx * 0.07, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col justify-between rounded-[6px] border border-chalk-hairline bg-chalk-surface/94 p-7 shadow-[0_12px_30px_rgba(17,16,14,0.06)] backdrop-blur-sm"
              >
                <div>
                  <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.16em]">
                    <span className="text-chalk-muted">ENGINE {eng.index}</span>
                    <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: eng.accent }} />
                  </div>
                  <h3 className="mt-4 font-bricolage text-[30px] font-bold leading-tight tracking-[-0.02em] text-chalk-ink">
                    {eng.title}
                  </h3>
                  <p className="mt-1 font-mono text-[11.5px] font-medium text-chalk-signal">
                    {eng.subtitle}
                  </p>
                  <p className="mt-4 font-sans text-[14.5px] leading-[1.7] text-chalk-muted">
                    {eng.description}
                  </p>
                </div>
                <ul className="mt-6 space-y-2.5 border-t border-chalk-hairline pt-5">
                  {eng.capabilities.map((cap) => (
                    <li key={cap} className="flex items-start gap-2.5 font-sans text-[13.5px] leading-[1.55] text-chalk-ink">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-chalk-signal" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* TRANSITION 2: 3D HONEYCOMB HEX-TILE LIFT (WARM CHALK -> DEEP OBSIDIAN) */}
      <HoneycombHexLiftBridge direction="light-to-dark" />

      {/* ROOM 03: DEEP DARK — TRANSPARENT ZAR PRICING TIERS (Space Grotesk + Atmospheric /hero/bg-3.webp) */}
      <section className="sl-texture-obsidian relative overflow-hidden py-24 sm:py-32">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[0.12]">
          <Image src="/hero/bg-3.webp" alt="" fill sizes="100vw" className="object-cover object-center" />
          <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/80 to-ink" />
        </div>
        <div className="relative z-10 mx-auto max-w-[1260px] px-[clamp(16px,4vw,48px)]">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="font-mono text-[11px] tracking-[0.18em] text-amber">
                02 / TRANSPARENT ZAR INVESTMENT
              </span>
              <h2 className="mt-3 font-space text-[clamp(32px,4.4vw,52px)] font-bold leading-[1.08] tracking-[-0.025em] text-bone">
                <CinematicMaskLine lines={["Clear scope. Clear Rands. Fast delivery."]} />
              </h2>
            </div>
            <Link href="/start-a-build" className="font-mono text-[11.5px] tracking-[0.12em] text-signal hover:underline">
              BUILD CUSTOM QUOTE →
            </Link>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {tiers.map((tier) => (
              <TiltCard
                key={tier.name}
                maxTilt={6}
                className="flex h-full flex-col justify-between rounded-[6px] border border-hairline bg-ink-raised/92 p-7 shadow-[0_18px_40px_rgba(0,0,0,0.45)] sm:p-8"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 font-mono text-[11px] tracking-[0.16em]">
                    <span className="text-amber">{tier.time}</span>
                    <span className="font-semibold text-bone">{tier.price}</span>
                  </div>
                  <h3 className="mt-4 font-space text-[30px] font-bold text-bone">
                    {tier.name}
                  </h3>
                  <p className="mt-3 font-sans text-[15px] leading-[1.7] text-bone-dim">
                    {tier.body}
                  </p>
                  <ul className="mt-6 space-y-2.5 border-t border-hairline pt-5">
                    {tier.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 font-sans text-[14px] text-bone-bright">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-signal" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-7 pt-2">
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

          <div className="mt-12 grid gap-4 border-t border-hairline pt-10 sm:grid-cols-2 lg:grid-cols-4">
            {SLA.map((s) => (
              <div key={s.what} className="rounded-[4px] border border-hairline/80 bg-ink-raised/65 p-5">
                <div className="font-space text-[24px] font-bold text-bone">{s.time}</div>
                <div className="mt-1 font-mono text-[11px] tracking-[0.14em] text-amber">{s.what.toUpperCase()}</div>
                <p className="mt-2 font-sans text-[13px] leading-[1.6] text-bone-dim">{s.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TRANSITION 3: DEPTH-OF-FIELD PARALLAX (DEEP OBSIDIAN -> WARM CHALK) */}
      <DepthOfFieldParallaxBridge direction="dark-to-light" />

      {/* ROOM 04: WARM CHALK — SOUTH AFRICAN SPECIALTIES (Cormorant Garamond) */}
      <section className="sl-texture-chalk py-24 sm:py-32">
        <div className="mx-auto max-w-[1260px] px-[clamp(16px,4vw,48px)]">
          <span className="font-mono text-[11px] font-semibold tracking-[0.18em] text-chalk-signal">
            03 / SOUTH AFRICAN SPECIALTIES
          </span>
          <h2 className="mt-3 font-cormorant text-[clamp(34px,4.4vw,54px)] font-semibold italic leading-[1.06] text-chalk-ink">
            <WordLiftReveal text="Dedicated service rooms." />
          </h2>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {SA_SPECIALTIES.map((sp) => (
              <Link
                key={sp.href}
                href={sp.href}
                className="group flex flex-col justify-between rounded-[6px] border border-chalk-hairline bg-chalk-surface p-7 transition-all duration-300 hover:-translate-y-1 hover:border-chalk-ink hover:shadow-[0_14px_32px_rgba(17,16,14,0.08)]"
              >
                <div>
                  <span className="font-mono text-[10.5px] font-medium tracking-[0.16em] text-chalk-muted">
                    {sp.eyebrow}
                  </span>
                  <h3 className="mt-3 font-cormorant text-[28px] font-semibold leading-tight text-chalk-ink">
                    {sp.title}
                  </h3>
                  <p className="mt-3 font-sans text-[14.5px] leading-[1.68] text-chalk-muted">
                    {sp.summary}
                  </p>
                </div>
                <span className="mt-6 inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold tracking-[0.12em] text-chalk-signal">
                  READ FULL SCOPE
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* TRANSITION 4: ATMOSPHERIC DISSOLVE (WARM CHALK -> DARK FOOTER) */}
      <AtmosphericDissolveBridge direction="light-to-dark" />
    </>
  );
}
