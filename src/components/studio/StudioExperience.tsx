"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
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
    const jump = (top: number) => {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(top, { immediate: true, force: true });
      } else {
        window.scrollTo({ top, behavior: "instant" as ScrollBehavior });
      }
    };
    const hash = window.location.hash.slice(1);
    let target: HTMLElement | null = null;
    if (hash) {
      try {
        target = document.getElementById(decodeURIComponent(hash));
      } catch {
        target = document.getElementById(hash);
      }
    }
    const place = () => {
      if (!target) {
        jump(0);
        return;
      }
      const margin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
      jump(Math.max(0, target.getBoundingClientRect().top + window.scrollY - margin));
    };
    place();
    // Sections that render lazily can change height after the first jump, so
    // settle on the same spot once more after layout has caught up.
    const settle = target ? window.setTimeout(place, 350) : undefined;
    const timer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 120);
    return () => {
      window.clearTimeout(timer);
      if (settle !== undefined) window.clearTimeout(settle);
    };
  }, [pathname]);

  // Jumping between anchors on the same page does not change the pathname,
  // so follow hash changes separately.
  useEffect(() => {
    const onHash = () => {
      const hash = window.location.hash.slice(1);
      if (!hash) return;
      let target: HTMLElement | null = null;
      try {
        target = document.getElementById(decodeURIComponent(hash));
      } catch {
        target = document.getElementById(hash);
      }
      if (!target) return;
      const margin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
      const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - margin);
      if (lenisRef.current) lenisRef.current.scrollTo(top, { immediate: true, force: true });
      else window.scrollTo({ top, behavior: "instant" as ScrollBehavior });
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  // On phones the menu links sit in a closed drawer, so they are not
  // prefetched until the menu opens. Warm the main tabs once the page is idle.
  const router = useRouter();
  useEffect(() => {
    if (!idleReady) return;
    // Start well after first paint so the prefetch does not compete with loading.
    const timer = window.setTimeout(() => {
      for (const href of ["/", "/work", "/systems", "/start-a-build"]) {
        if (href !== pathname) router.prefetch(href);
      }
    }, 4000);
    return () => window.clearTimeout(timer);
  }, [idleReady, pathname, router]);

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
      {children}
    </>
  );
}
