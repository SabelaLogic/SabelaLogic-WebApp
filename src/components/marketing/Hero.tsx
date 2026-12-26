"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { HERO_STATS } from "@/lib/data/site-content";
import { AccentText } from "./AccentText";

interface HeroSlide {
  src: string;
  alt: string;
  durationMs: number;
  isPortrait?: boolean;
  objectPosition: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    src: "/hero/bg-4.webp",
    alt: "Wax and chalk mosaic portrait of Lunga Xhamela",
    durationMs: 13000,
    isPortrait: true,
    objectPosition: "74% 20%",
  },
  {
    src: "/hero/dragon.webp",
    alt: "",
    durationMs: 6000,
    objectPosition: "72% 45%",
  },
  {
    src: "/hero/bg-2.webp",
    alt: "",
    durationMs: 6000,
    objectPosition: "70% 35%",
  },
  {
    src: "/hero/bg-3.webp",
    alt: "",
    durationMs: 6000,
    objectPosition: "68% 40%",
  },
];

function parseStatValue(raw: string): { target: number; suffix: string } {
  const m = /^(\d+)(.*)$/.exec(raw.trim());
  if (!m) return { target: 0, suffix: raw };
  return { target: Number(m[1]), suffix: m[2] };
}

function RollingNumber({
  raw,
  active,
  delayMs,
}: {
  raw: string;
  active: boolean;
  delayMs: number;
}) {
  const { target, suffix } = parseStatValue(raw);
  const [val, setVal] = useState(target);
  const ranRef = useRef(false);

  useEffect(() => {
    if (!active || ranRef.current) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      ranRef.current = true;
      setVal(target);
      return;
    }

    ranRef.current = true;
    setVal(0);
    let rafId = 0;
    const timeoutId = window.setTimeout(() => {
      const start = performance.now();
      const duration = 820;
      const step = (now: number) => {
        const t = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - t, 3);
        setVal(Math.round(target * eased));
        if (t < 1) {
          rafId = requestAnimationFrame(step);
        } else {
          setVal(target);
        }
      };
      rafId = requestAnimationFrame(step);
    }, delayMs);

    return () => {
      window.clearTimeout(timeoutId);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [active, delayMs, target]);

  return (
    <>
      {val}
      {suffix}
    </>
  );
}

export function Hero() {
  const [slide, setSlide] = useState(0);
  const [statsEntered, setStatsEntered] = useState(false);
  const [statsSettled, setStatsSettled] = useState(false);
  const heroRef = useRef<HTMLElement | null>(null);
  const statsRef = useRef<HTMLDivElement | null>(null);
  const bgLayerRef = useRef<HTMLDivElement | null>(null);
  const gridLayerRef = useRef<HTMLDivElement | null>(null);

  // Per-slide hold duration (13s for pipe portrait centerpiece, 6s for others)
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;
    const hold = HERO_SLIDES[slide]?.durationMs ?? 6000;
    const timer = window.setTimeout(() => {
      setSlide((s) => (s + 1) % HERO_SLIDES.length);
    }, hold);
    return () => window.clearTimeout(timer);
  }, [slide]);

  // Trigger alternating vertical 3D depth-of-field stat entrance
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      setStatsEntered(true);
      setStatsSettled(true);
      return;
    }

    const isMobile = window.innerWidth < 768;
    let settleTimer = 0;

    const triggerEnter = () => {
      setStatsEntered(true);
      settleTimer = window.setTimeout(() => setStatsSettled(true), 1350);
    };

    if (!isMobile) {
      const mountTimer = window.setTimeout(triggerEnter, 260);
      return () => {
        window.clearTimeout(mountTimer);
        window.clearTimeout(settleTimer);
      };
    }

    const el = statsRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          triggerEnter();
          io.disconnect();
        }
      },
      { threshold: 0.18 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      window.clearTimeout(settleTimer);
    };
  }, []);

  // Two-layer subtle pointer parallax on desktop
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (reduceMotion || !finePointer) return;

    const section = heroRef.current;
    if (!section) return;

    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;
    let rafId = 0;

    const tick = () => {
      curX += (targetX - curX) * 0.08;
      curY += (targetY - curY) * 0.08;
      if (bgLayerRef.current) {
        bgLayerRef.current.style.transform = `translate3d(${(curX * -14).toFixed(2)}px, ${(curY * -10).toFixed(2)}px, 0) scale(1.04)`;
      }
      if (gridLayerRef.current) {
        gridLayerRef.current.style.transform = `translate3d(${(curX * 22).toFixed(2)}px, ${(curY * 16).toFixed(2)}px, 0)`;
      }
      if (Math.abs(targetX - curX) > 0.001 || Math.abs(targetY - curY) > 0.001) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const onMove = (e: PointerEvent) => {
      const rect = section.getBoundingClientRect();
      targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    const onLeave = () => {
      targetX = 0;
      targetY = 0;
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    section.addEventListener("pointermove", onMove, { passive: true });
    section.addEventListener("pointerleave", onLeave, { passive: true });
    return () => {
      section.removeEventListener("pointermove", onMove);
      section.removeEventListener("pointerleave", onLeave);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const handleCardMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!statsSettled) return;
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const nx = (x / rect.width - 0.5) * 2;
    const ny = (y / rect.height - 0.5) * 2;
    el.style.setProperty("--mx", `${x.toFixed(1)}px`);
    el.style.setProperty("--my", `${y.toFixed(1)}px`);
    el.style.setProperty("--rx", `${(-ny * 7).toFixed(2)}deg`);
    el.style.setProperty("--ry", `${(nx * 7).toFixed(2)}deg`);
  };

  const handleCardLeave = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  };

  const activeSlide = HERO_SLIDES[slide];

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative flex min-h-[clamp(600px,90vh,920px)] items-center overflow-hidden border-b border-hairline px-[clamp(16px,4vw,48px)] pt-[clamp(56px,8vw,108px)] pb-[clamp(56px,7vw,88px)]"
    >
      {/* Layer 1: Parallax Artwork Background */}
      <div
        ref={bgLayerRef}
        className="absolute inset-0 overflow-hidden bg-ink will-change-transform"
        style={{ transform: "scale(1.04)" }}
      >
        {HERO_SLIDES.map((s, i) => (
          <div
            key={s.src}
            className="absolute inset-0 transition-opacity duration-[1800ms] ease-in-out"
            style={{ opacity: slide === i ? 1 : 0 }}
          >
            <Image
              src={s.src}
              alt={s.alt}
              fill
              priority={i === 0}
              sizes="100vw"
              className="object-cover [animation:drift_32s_ease-in-out_infinite_alternate]"
              style={{
                inset: "-4%",
                width: "108%",
                height: "108%",
                objectPosition: s.objectPosition,
                filter: s.isPortrait
                  ? "grayscale(12%) contrast(112%) brightness(0.86) saturate(0.94)"
                  : "grayscale(68%) contrast(130%) brightness(0.74)",
              }}
            />
          </div>
        ))}
      </div>

      {/* Warm editorial lighting scrim — keeps left copy crisp while letting portrait shine on right */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-1000"
        style={{
          background: activeSlide?.isPortrait
            ? "linear-gradient(96deg, rgba(8,8,7,0.96) 0%, rgba(8,8,7,0.84) 36%, rgba(8,8,7,0.34) 64%, rgba(8,8,7,0.16) 100%)"
            : "linear-gradient(105deg, rgba(8,9,10,0.94) 0%, rgba(8,9,10,0.82) 42%, rgba(8,9,10,0.38) 100%)",
        }}
      />
      {/* Warm editorial rim glow for the pipe portrait centerpiece */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-1000"
        style={{
          opacity: activeSlide?.isPortrait ? 1 : 0.35,
          background:
            "radial-gradient(ellipse 46% 58% at 76% 36%, rgba(242,169,59,0.14) 0%, rgba(224,74,58,0.08) 42%, transparent 74%)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: "linear-gradient(to top, #080807 0%, rgba(8,8,7,0.5) 14%, rgba(8,8,7,0) 36%)",
        }}
      />

      {/* Layer 2: Faster Parallax Architectural Grid */}
      <div
        ref={gridLayerRef}
        className="pointer-events-none absolute inset-0 will-change-transform [animation:sl-grid-pulse_7s_ease-in-out_infinite]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(224,74,58,0.055) 1px, transparent 1px), linear-gradient(90deg, rgba(224,74,58,0.055) 1px, transparent 1px)",
          backgroundSize: "52px 52px",
          maskImage: "radial-gradient(ellipse 86% 68% at 22% 10%, #000 18%, transparent 78%)",
          WebkitMaskImage: "radial-gradient(ellipse 86% 68% at 22% 10%, #000 18%, transparent 78%)",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-[1180px]">
        <div className="mb-6 flex items-center gap-3 font-mono text-[11px] tracking-[0.22em] text-signal">
          <span
            className="h-px w-[26px] origin-left bg-signal"
            style={{
              animation:
                "sl-draw 900ms cubic-bezier(.7,0,.3,1) both, sl-signal 3.4s ease-in-out 1s infinite",
            }}
          />
          BLOEMFONTEIN, SOUTH AFRICA — AVAILABLE FOR WORK
        </div>

        {/* Masked line-by-line blur-to-sharp headline reveal */}
        <h1
          className="mb-6 max-w-[15ch] font-display text-[clamp(40px,7.2vw,88px)] leading-[0.98] font-extrabold tracking-[-0.03em]"
          style={{ textWrap: "balance" }}
        >
          <span className="sl-hero-mask">
            <span className="sl-hero-line" style={{ animationDelay: "80ms" }}>
              <AccentText text="Beautiful is" />
            </span>
          </span>
          <span className="sl-hero-mask">
            <span className="sl-hero-line" style={{ animationDelay: "210ms" }}>
              the <span className="text-grey">easy</span> half.
            </span>
          </span>
        </h1>

        <p
          className="mb-9 max-w-[52ch] text-[clamp(14px,1.4vw,16.5px)] leading-[1.7] text-bone-dim"
          style={{ textWrap: "pretty" }}
        >
          I design and build digital systems that carry real weight — websites
          that win trust on sight, bookings and payments that clear without
          friction, and reliable operations that run while you serve your
          clients. Both halves, or it isn&rsquo;t finished.
        </p>

        <div className="mb-12 flex flex-wrap gap-3">
          <Link
            href="/start-a-build"
            className="sl-ping sl-cta-primary flex items-center gap-[10px] rounded-[2px] bg-signal px-6 py-3.5 text-[13px] font-bold tracking-[0.06em] text-ink"
            style={{
              boxShadow:
                "rgba(224,74,58,0.28) 0 1px 3px 0, rgba(0,0,0,0.5) 0 4px 10px 3px",
            }}
          >
            START A BUILD →
          </Link>
          <a
            href="#work"
            className="sl-cta-secondary flex items-center gap-[10px] rounded-[2px] border border-[#3a3533] bg-ink/55 px-6 py-3.5 text-[13px] text-bone backdrop-blur-[8px]"
          >
            SEE WHAT I&rsquo;VE SHIPPED
          </a>
        </div>

        <div className="mb-7 flex items-center gap-[10px]">
          {HERO_SLIDES.map((s, i) => (
            <button
              key={s.src}
              type="button"
              onClick={() => setSlide(i)}
              aria-label={`Show hero image ${i + 1}`}
              className="h-[2px] cursor-pointer rounded-[2px] border-0 p-0 transition-all duration-[400ms]"
              style={{
                width: slide === i ? "38px" : "16px",
                background: slide === i ? "#e04a3a" : "#4a4542",
              }}
            />
          ))}
          <span className="ml-1.5 font-mono text-[10px] tracking-[0.16em] text-grey-darker">
            {String(slide + 1).padStart(2, "0")} / 04
          </span>
        </div>

        {/* Top 4 Hero Stat Blocks — Alternating Vertical 3D Depth-of-Field Choreography */}
        <div
          ref={statsRef}
          className="sl-dof-stage grid grid-cols-2 gap-3 md:grid-cols-4"
        >
          {HERO_STATS.map((s, i) => {
            const dir = i % 2 === 0 ? "down" : "up";
            const delayMs = i * 110;
            return (
              <div
                key={s.k}
                data-dir={dir}
                data-entered={statsEntered ? "true" : "false"}
                data-settled={statsSettled ? "true" : "false"}
                onPointerMove={handleCardMove}
                onPointerLeave={handleCardLeave}
                className="sl-dof-card sl-tilt-glow rounded-[2px] border border-hairline bg-ink-raised/90 px-5 py-5 backdrop-blur-[10px]"
                style={{
                  transitionDelay: statsSettled ? "0ms" : `${delayMs}ms`,
                  boxShadow: "rgba(0,0,0,0.45) 0 12px 30px -10px",
                  ["--card-accent" as string]: "#e04a3a",
                }}
              >
                <div className="relative z-10">
                  <div className="mb-2 font-display text-[clamp(26px,3.2vw,38px)] leading-none font-extrabold text-signal">
                    <RollingNumber
                      raw={s.v}
                      active={statsEntered}
                      delayMs={delayMs + 140}
                    />
                  </div>
                  <div className="text-[10.5px] leading-[1.5] tracking-[0.13em] text-grey">
                    {s.k}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
