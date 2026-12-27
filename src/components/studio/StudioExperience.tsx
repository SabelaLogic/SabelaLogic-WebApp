"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import dynamic from "next/dynamic";
import Lenis from "lenis";

const WeightedMotion = dynamic(
  () => import("@/components/studio/WeightedMotion").then((m) => m.WeightedMotion),
  { ssr: false },
);

const AmbientEventsLayer = dynamic(
  () => import("@/components/studio/AmbientEventsLayer").then((m) => m.AmbientEventsLayer),
  { ssr: false },
);

gsap.registerPlugin(ScrollTrigger);

export function StudioExperience({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);
  const [finePointer, setFinePointer] = useState(false);
  const [idleReady, setIdleReady] = useState(false);

  useEffect(() => {
    const w = window as Window & { requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number; cancelIdleCallback?: (id: number) => void };
    if (w.requestIdleCallback) {
      const id = w.requestIdleCallback(() => setIdleReady(true), { timeout: 2200 });
      return () => w.cancelIdleCallback?.(id);
    }
    const t = window.setTimeout(() => setIdleReady(true), 1600);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    const lenis = new Lenis({
      lerp: 0.08,
      smoothWheel: true,
    });
    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    }
    const timer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 120);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  useEffect(() => {
    const isFine =
      window.matchMedia("(pointer: fine)").matches &&
      window.matchMedia("(hover: hover)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setFinePointer(isFine);
    if (!isFine) return;

    const onMove = (e: PointerEvent) => {
      if (ringRef.current) {
        gsap.to(ringRef.current, {
          x: e.clientX - 18,
          y: e.clientY - 18,
          duration: 0.4,
          ease: "power3.out",
          overwrite: "auto",
        });
      }
      if (dotRef.current) {
        gsap.to(dotRef.current, {
          x: e.clientX - 3,
          y: e.clientY - 3,
          duration: 0.14,
          ease: "power2.out",
          overwrite: "auto",
        });
      }
    };

    const onOver = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      const interactive = target?.closest("a, button, [role='button'], [data-cursor='interactive']");
      if (ringRef.current) {
        gsap.to(ringRef.current, {
          scale: interactive ? 1.65 : 1,
          borderColor: interactive ? "rgba(224, 74, 58, 0.85)" : "rgba(242, 239, 233, 0.35)",
          backgroundColor: interactive ? "rgba(224, 74, 58, 0.08)" : "transparent",
          duration: 0.25,
          ease: "power2.out",
        });
      }
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerover", onOver, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
    };
  }, []);

  return (
    <>
      {finePointer && (
        <>
          <div
            ref={ringRef}
            aria-hidden="true"
            className="sl-cursor-ring hidden h-9 w-9 border border-bone/35 mix-blend-difference md:block"
          />
          <div
            ref={dotRef}
            aria-hidden="true"
            className="sl-cursor-dot hidden h-1.5 w-1.5 bg-signal md:block"
          />
        </>
      )}
      {idleReady && <AmbientEventsLayer />}
      {idleReady && <WeightedMotion />}
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={pathname}
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -26 }}
          transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </>
  );
}
