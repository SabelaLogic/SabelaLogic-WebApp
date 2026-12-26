"use client";

import { useEffect, useRef } from "react";
import Typed from "typed.js";

const DEFAULT_STRINGS = [
  "Bookings.",
  "Payments.",
  "Follow-ups.",
  "Client Portals.",
];

export function TypedOutcome({ strings = DEFAULT_STRINGS }: { strings?: string[] }) {
  const elRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (!elRef.current) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      elRef.current.textContent = strings[0];
      return;
    }

    const typed = new Typed(elRef.current, {
      strings,
      typeSpeed: 48,
      backSpeed: 28,
      backDelay: 1700,
      startDelay: 350,
      loop: true,
      showCursor: true,
      cursorChar: "|",
    });

    return () => typed.destroy();
  }, [strings]);

  return (
    <span className="inline-flex items-baseline text-signal italic">
      <span ref={elRef}>{strings[0]}</span>
    </span>
  );
}
