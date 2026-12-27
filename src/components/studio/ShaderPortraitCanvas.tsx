"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

const SECONDARY_PLATES = ["/hero/bg-2.webp", "/hero/bg-3.webp", "/hero/dragon.webp"];

export function ShaderPortraitCanvas({
  hovered,
  secondaryIndex = 0,
}: {
  hovered: boolean;
  secondaryIndex?: number;
}) {
  const glowRef = useRef<HTMLDivElement | null>(null);
  const showSecondary = hovered || secondaryIndex > 0;
  const secondarySrc = SECONDARY_PLATES[secondaryIndex % SECONDARY_PLATES.length];

  useEffect(() => {
    const el = glowRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      el.style.setProperty("--mx", `${(e.clientX / window.innerWidth) * 100}%`);
      el.style.setProperty("--my", `${(e.clientY / window.innerHeight) * 100}%`);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div
        className="absolute inset-0 transition-transform duration-1000 ease-out"
        style={{ transform: hovered ? "scale(1.045)" : "scale(1.01)" }}
      >
        <picture>
          <source media="(max-width: 640px)" srcSet="/hero/bg-4-mobile.avif" type="image/avif" />
            <source media="(max-width: 640px)" srcSet="/hero/bg-4-mobile.webp" type="image/webp" />
          <img
            src="/hero/bg-4.webp"
            alt=""
            width={1360}
            height={1238}
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover object-[72%_center] sm:object-[64%_center]"
          />
        </picture>
      </div>

      {showSecondary && (
        <div
          className="absolute inset-0 transition-all duration-700 ease-out"
          style={{
            opacity: hovered ? 0.52 : 0.34,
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
      )}

      <div
        ref={glowRef}
        className="absolute inset-0 opacity-75 transition-opacity duration-500"
        style={{
          background:
            "radial-gradient(560px circle at var(--mx, 68%) var(--my, 38%), rgba(224,74,58,0.18), rgba(242,169,59,0.08) 38%, transparent 70%)",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/55 to-ink/15" />
    </div>
  );
}
