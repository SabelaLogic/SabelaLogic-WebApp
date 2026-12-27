"use client";

import { useEffect, useRef } from "react";

/**
 * Lightweight architectural wireframe linework centerpiece.
 * Replaces heavy 3D runtime with crisp vector geometry and gentle pointer parallax.
 */
export function SculpturalStage3D() {
  const wrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    const el = wrapRef.current;
    if (!el) return;

    const onMove = (ev: PointerEvent) => {
      if (ev.pointerType !== "mouse") return;
      const rect = el.getBoundingClientRect();
      const nx = ((ev.clientX - rect.left) / rect.width - 0.5) * 14;
      const ny = ((ev.clientY - rect.top) / rect.height - 0.5) * -14;
      el.style.setProperty("--rx", ny.toFixed(2) + "deg");
      el.style.setProperty("--ry", nx.toFixed(2) + "deg");
    };
    const onLeave = () => {
      el.style.setProperty("--rx", "0deg");
      el.style.setProperty("--ry", "0deg");
    };

    el.addEventListener("pointermove", onMove, { passive: true });
    el.addEventListener("pointerleave", onLeave);
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className="relative mx-auto flex h-[320px] w-full max-w-[460px] items-center justify-center sm:h-[400px]"
      style={{ perspective: "900px" }}
    >
      <div
        className="relative h-full w-full transition-transform duration-300 ease-out"
        style={{
          transform: "rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg))",
        }}
      >
        <svg viewBox="0 0 420 360" fill="none" className="h-full w-full overflow-visible">
          <defs>
            <linearGradient id="sl-wire-red" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#e04a3a" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#f2a93b" stopOpacity="0.85" />
            </linearGradient>
          </defs>

          {/* Outer orbital calibration rings */}
          <g className="origin-center animate-[spin_42s_linear_infinite]">
            <circle cx="210" cy="180" r="142" stroke="#f2efe9" strokeOpacity="0.16" strokeWidth="1" strokeDasharray="4 8" />
            <circle cx="210" cy="180" r="112" stroke="#f2a93b" strokeOpacity="0.32" strokeWidth="1" strokeDasharray="18 10" />
            <circle cx="352" cy="180" r="3.5" fill="#e04a3a" />
            <circle cx="68" cy="180" r="2.5" fill="#f2a93b" />
          </g>

          {/* Opposing architectural ellipse */}
          <g className="origin-center animate-[spin_28s_linear_infinite_reverse]">
            <ellipse cx="210" cy="180" rx="156" ry="58" transform="rotate(-22 210 180)" stroke="#e04a3a" strokeOpacity="0.48" strokeWidth="1.15" />
            <ellipse cx="210" cy="180" rx="156" ry="58" transform="rotate(34 210 180)" stroke="#f2efe9" strokeOpacity="0.22" strokeWidth="1" />
          </g>

          {/* Isometric wireframe cube & internal meridian lines */}
          <g stroke="url(#sl-wire-red)" strokeWidth="1.4" strokeLinejoin="round">
            <polygon points="210,72 302,126 302,234 210,288 118,234 118,126" fill="#0d0c0c" fillOpacity="0.45" />
            <polyline points="118,126 210,180 302,126" />
            <line x1="210" y1="180" x2="210" y2="288" />
            <polygon points="210,108 270,143 270,217 210,252 150,217 150,143" stroke="#f2efe9" strokeOpacity="0.35" strokeWidth="1" />
            <line x1="210" y1="72" x2="210" y2="108" strokeOpacity="0.5" />
            <line x1="302" y1="234" x2="270" y2="217" strokeOpacity="0.5" />
            <line x1="118" y1="234" x2="150" y2="217" strokeOpacity="0.5" />
          </g>

          {/* Precision anchor nodes */}
          <circle cx="210" cy="72" r="3" fill="#f2efe9" />
          <circle cx="302" cy="126" r="3" fill="#f2a93b" />
          <circle cx="118" cy="126" r="3" fill="#e04a3a" />
          <circle cx="210" cy="180" r="4" fill="#e04a3a" />
          <circle cx="210" cy="288" r="3" fill="#f2efe9" />

          {/* Architectural crosshair guides */}
          <line x1="40" y1="180" x2="88" y2="180" stroke="#f2efe9" strokeOpacity="0.2" strokeWidth="1" />
          <line x1="332" y1="180" x2="380" y2="180" stroke="#f2efe9" strokeOpacity="0.2" strokeWidth="1" />
          <line x1="210" y1="24" x2="210" y2="56" stroke="#f2efe9" strokeOpacity="0.2" strokeWidth="1" />
          <line x1="210" y1="304" x2="210" y2="336" stroke="#f2efe9" strokeOpacity="0.2" strokeWidth="1" />
        </svg>
      </div>
    </div>
  );
}
