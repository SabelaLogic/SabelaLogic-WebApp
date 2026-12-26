"use client";

import { useEffect, useRef } from "react";
import VanillaTilt from "vanilla-tilt";

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  glare?: boolean;
  maxGlare?: number;
}

export function TiltCard({
  children,
  className = "",
  maxTilt = 9,
  glare = true,
  maxGlare = 0.14,
}: TiltCardProps) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const isFine =
      window.matchMedia("(pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isFine) return;

    VanillaTilt.init(el, {
      max: maxTilt,
      speed: 380,
      glare,
      "max-glare": maxGlare,
      perspective: 1000,
      scale: 1.015,
    });

    const node = el as HTMLDivElement & { vanillaTilt?: { destroy: () => void } };
    return () => {
      node.vanillaTilt?.destroy();
    };
  }, [maxTilt, glare, maxGlare]);

  return (
    <div ref={ref} data-cursor="interactive" className={className}>
      {children}
    </div>
  );
}
