"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import {
  FLAGSHIP_OUTCOMES,
  SHOWROOM_CLIENTS,
  type FlagshipOutcome,
  type ShowroomClient,
  type WorkCategory,
} from "@/lib/data/studio-catalog";
import { TiltCard } from "@/components/studio/TiltCard";
import { DeviceMockupStage } from "@/components/studio/DeviceMockupStage";
import { PerspectiveSplitFlip, ElasticBounceHeading, CinematicMaskLine } from "@/components/studio/KineticTypography";
import {
  DepthOfFieldParallaxBridge,
  HoneycombHexLiftBridge,
} from "@/components/transitions/SiloBridges";

const CATEGORIES: WorkCategory[] = ["All", "Finance", "Beauty & Salon", "IT & Retail"];

export function WorkShowroom() {
  const [activeCategory, setActiveCategory] = useState<WorkCategory>("All");
  const [clients, setClients] = useState<ShowroomClient[]>(SHOWROOM_CLIENTS);
  const [flagships, setFlagships] = useState<FlagshipOutcome[]>(FLAGSHIP_OUTCOMES);

  useEffect(() => {
    let active = true;
    fetch("/svc/work")
      .then((r) => (r.ok ? (r.json() as Promise<{ clients?: ShowroomClient[]; flagships?: FlagshipOutcome[] }>) : null))
      .then((data) => {
        if (!active || !data) return;
        if (Array.isArray(data.clients) && data.clients.length > 0) setClients(data.clients);
        if (Array.isArray(data.flagships) && data.flagships.length > 0) setFlagships(data.flagships);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const filtered =
    activeCategory === "All"
      ? clients
      : clients.filter((c) => c.category === activeCategory);

  return (
    <>
      {/* ROOM 01: DARK — EDITORIAL HEADER & SWIPER 3D COVERFLOW WITH LAPTOP + MOBILE MOCKUPS (Cormorant Garamond) */}
      <section className="sl-texture-obsidian relative overflow-hidden pb-20 pt-16 sm:pb-28 sm:pt-24">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[0.14]">
          <Image src="/hero/bg-3.webp" alt="" fill sizes="100vw" className="object-cover object-center" />
          <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/70 to-ink" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1320px] px-[clamp(16px,4vw,48px)]">
          <div className="max-w-[700px]">
            <span className="font-mono text-[11px] tracking-[0.18em] text-signal">
              CLIENT SHOWROOM · LIVE PRODUCTION BUILDS
            </span>
            <h1 className="mt-4 font-cormorant text-[clamp(44px,6vw,80px)] font-medium italic leading-[1.01] tracking-[-0.02em] text-bone">
              <PerspectiveSplitFlip lines={["Real businesses.", "Live systems."]} />
            </h1>
            <p className="mt-5 max-w-[50ch] font-sans text-[16px] leading-[1.7] text-bone-dim">
              Drag or swipe through active South African client platforms — rendered live across desktop and mobile.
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
                rotate: 20,
                stretch: 0,
                depth: 150,
                modifier: 1.1,
                slideShadows: true,
              }}
              pagination={{ clickable: true }}
              className="sl-swiper-coverflow"
            >
              {clients.map((client) => (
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
      <DepthOfFieldParallaxBridge direction="dark-to-light" />

      {/* ROOM 02: WARM CHALK — FILTERABLE CLIENT ARCHIVE WITH MOCKUPS (Bricolage Grotesque) */}
      <section className="sl-texture-chalk py-24 sm:py-32">
        <div className="mx-auto max-w-[1260px] px-[clamp(16px,4vw,48px)]">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="font-mono text-[11px] font-semibold tracking-[0.18em] text-chalk-signal">
                CURATED ARCHIVE
              </span>
              <h2 className="mt-3 font-bricolage text-[clamp(32px,4.2vw,52px)] font-bold leading-[1.06] tracking-[-0.03em] text-chalk-ink">
                <ElasticBounceHeading text="Filter by industry." />
              </h2>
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
              {filtered.map((client) => (
                <motion.div
                  key={client.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96, y: 16 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: -12 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  <TiltCard
                    maxTilt={6}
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
                      <div className="mt-6 flex items-center justify-between border-t border-chalk-hairline pt-5">
                        <a
                          href={client.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 font-mono text-[11.5px] font-semibold tracking-[0.12em] text-chalk-ink transition-colors hover:text-chalk-signal"
                        >
                          VISIT LIVE SITE
                          <ArrowUpRight className="h-4 w-4" />
                        </a>
                        <Link
                          href="/start-a-build"
                          className="font-mono text-[11px] font-medium tracking-[0.1em] text-chalk-signal hover:underline"
                        >
                          BUILD SIMILAR →
                        </Link>
                      </div>
                    </div>
                  </TiltCard>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* TRANSITION 2: 3D HONEYCOMB HEX-TILE LIFT (WARM CHALK -> DEEP OBSIDIAN) */}
      <HoneycombHexLiftBridge direction="light-to-dark" />

      {/* ROOM 03: DEEP DARK — FLAGSHIP CASE OUTCOMES (Space Grotesk + Atmospheric Backdrop) */}
      <section className="sl-texture-obsidian relative overflow-hidden py-24 sm:py-32">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[0.1]">
          <Image src="/hero/dragon.webp" alt="" fill sizes="100vw" className="object-cover object-center" />
          <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/80 to-ink" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1260px] px-[clamp(16px,4vw,48px)]">
          <span className="font-mono text-[11px] tracking-[0.18em] text-amber">
            FLAGSHIP PLATFORMS
          </span>
          <h2 className="mt-3 font-space text-[clamp(30px,4vw,48px)] font-bold leading-[1.08] tracking-[-0.025em] text-bone">
            <CinematicMaskLine lines={["Systems built to run real operations."]} />
          </h2>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {flagships.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-[6px] border border-hairline bg-ink-raised/92 p-7 shadow-[0_18px_40px_rgba(0,0,0,0.45)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 font-mono text-[10px] tracking-[0.16em]">
                    <span className="text-grey">{item.tag}</span>
                    <span style={{ color: item.tone }}>{item.status}</span>
                  </div>
                  <h3 className="mt-4 font-space text-[24px] font-bold leading-tight text-bone">
                    {item.name}
                  </h3>
                  <p className="mt-4 font-sans text-[14.5px] leading-[1.7] text-bone-dim">
                    {item.challenge}
                  </p>
                  <p className="mt-4 border-t border-hairline pt-4 font-sans text-[14.5px] leading-[1.7] text-bone-bright">
                    {item.outcome}
                  </p>
                </div>
                {item.href && (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold tracking-[0.12em] text-signal hover:underline"
                  >
                    {item.cta || 'OPEN LIVE SITE'}
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}
              </div>
            ))}
          </div>

          <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-[6px] border border-hairline-hover bg-ink-raised/92 p-8 sm:flex-row sm:items-center sm:p-10">
            <div>
              <h3 className="font-space text-[clamp(24px,3vw,34px)] font-bold text-bone">
                Ready to put your business on this wall?
              </h3>
              <p className="mt-2 font-sans text-[15px] text-bone-dim">
                Toggle the exact features you need and get a live ZAR estimate and timeline in two minutes.
              </p>
            </div>
            <Link
              href="/start-a-build"
              className="sl-submit inline-flex min-h-[48px] shrink-0 items-center gap-2 rounded-[2px] bg-signal px-7 py-3.5 font-mono text-[12px] font-semibold tracking-[0.12em] text-ink"
            >
              CONFIGURE YOUR BUILD
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
