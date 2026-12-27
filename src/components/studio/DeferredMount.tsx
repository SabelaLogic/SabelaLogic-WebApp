"use client";

import { useEffect, useRef, useState } from "react";

// Holds back decorative animation layers until the browser is idle after load,
// or until the visitor scrolls near them, whichever comes first. The wrapper
// fills its positioned parent so nothing shifts when the layer appears.
export function DeferredMount({
  children,
  idleTimeout = 2500,
  rootMargin = "700px 0px",
  whenNearOnly = false,
}: {
  children: React.ReactNode;
  idleTimeout?: number;
  rootMargin?: string;
  /** Mount only when the wrapper approaches the viewport (skip the idle fallback). */
  whenNearOnly?: boolean;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (ready) return;
    let cancelled = false;
    const show = () => {
      if (!cancelled) setReady(true);
    };

    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    let idleId: number | undefined;
    let timerId: number | undefined;
    const scheduleIdle = () => {
      if (w.requestIdleCallback) idleId = w.requestIdleCallback(show, { timeout: idleTimeout });
      else timerId = window.setTimeout(show, Math.min(idleTimeout, 1200));
    };
    if (!whenNearOnly) {
      if (document.readyState === "complete") scheduleIdle();
      else window.addEventListener("load", scheduleIdle, { once: true });
    }

    let io: IntersectionObserver | undefined;
    if (whenNearOnly && !("IntersectionObserver" in window)) show();
    if (ref.current && "IntersectionObserver" in window) {
      io = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) show();
        },
        { rootMargin },
      );
      io.observe(ref.current);
    }

    return () => {
      cancelled = true;
      window.removeEventListener("load", scheduleIdle);
      if (idleId !== undefined) w.cancelIdleCallback?.(idleId);
      if (timerId !== undefined) window.clearTimeout(timerId);
      io?.disconnect();
    };
  }, [ready, idleTimeout, rootMargin, whenNearOnly]);

  return (
    <div ref={ref} className="pointer-events-none absolute inset-0" aria-hidden={ready ? undefined : true}>
      {ready ? children : null}
    </div>
  );
}
