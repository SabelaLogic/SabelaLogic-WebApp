"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

const SECONDARY_PLATES = ["/hero/bg-3.webp", "/hero/bg-2.webp", "/hero/dragon.webp"];

/**
 * Lightweight atmospheric hero canvas with static high-resolution fallback
 * (/hero/bg-4.webp) and subtle pointer-reactive ink wash — no heavy 3D bundle.
 */
export function ShaderPortraitCanvas({
  hovered,
  secondaryIndex = 0,
}: {
  hovered: boolean;
  secondaryIndex?: number;
}) {
  const glowRef = useRef<HTMLDivElement | null>(null);
  const secondarySrc = SECONDARY_PLATES[secondaryIndex % SECONDARY_PLATES.length];

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    const onMove = (ev: PointerEvent) => {
      if (ev.pointerType !== "mouse" || !glowRef.current) return;
      const x = (ev.clientX / window.innerWidth) * 100;
      const y = (ev.clientY / window.innerHeight) * 100;
      glowRef.current.style.setProperty("--mx", x.toFixed(1) + "%");
      glowRef.current.style.setProperty("--my", y.toFixed(1) + "%");
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Primary iconic mosaic portrait — priority LCP image */}
      <div
        className="absolute inset-0 transition-transform duration-1000 ease-out"
        style={{
          transform: hovered ? "scale(1.045)" : "scale(1.01)",
        }}
      >
        <Image
          src="/hero/bg-4.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[72%_center] sm:object-[64%_center]"
        />
      </div>

      {/* Interactive alternate plate melt */}
      <div
        className="absolute inset-0 transition-all duration-700 ease-out"
        style={{
          opacity: hovered ? 0.52 : 0,
          clipPath: hovered
            ? "polygon(0 0, 100% 0, 100% 100%, 0 100%)"
            : "polygon(35% 12%, 85% 0, 100% 88%, 22% 100%)",
          transform: hovered ? "scale(1.03)" : "scale(1.08)",
        }}
      >
        <Image
          src={secondarySrc}
          alt=""
          fill
          loading="lazy"
          sizes="100vw"
          className="object-cover object-center mix-blend-lighten"
        />
      </div>

      {/* Subtle pointer-reactive crimson & amber fluid ink wash */}
      <div
        ref={glowRef}
        className="absolute inset-0 opacity-75 transition-opacity duration-500"
        style={{
          background:
            "radial-gradient(560px circle at var(--mx, 68%) var(--my, 38%), rgba(224,74,58,0.18), rgba(242,169,59,0.08) 38%, transparent 70%)",
        }}
      />

      {/* Editorial vignette so left-column copy always hits high contrast */}
      <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/55 to-ink/15" />
    </div>
  );
}
