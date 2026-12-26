"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { AccentText } from "./AccentText";
import { LiveDot } from "./LiveDot";

const BrandCanvas = dynamic(() => import("./BrandScene").then((m) => m.BrandCanvas), {
  ssr: false,
});

type PinMode = "before" | "pinned" | "after";

function usePinMode(sectionRef: React.RefObject<HTMLElement | null>) {
  const [mode, setMode] = useState<PinMode>("before");

  useEffect(() => {
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.top > 0) setMode("before");
      else if (rect.bottom <= window.innerHeight) setMode("after");
      else setMode("pinned");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [sectionRef]);

  return mode;
}

export function BrandShowcase() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const mode = usePinMode(sectionRef);

  const stageClass =
    mode === "pinned"
      ? "fixed inset-x-0 top-0 h-screen w-full"
      : mode === "after"
        ? "absolute inset-x-0 bottom-0 h-screen w-full"
        : "absolute inset-x-0 top-0 h-screen w-full";

  return (
    <section
      id="showcase"
      ref={sectionRef}
      className="relative h-[145vh] border-b border-hairline bg-ink"
    >
      <div className={`${stageClass} overflow-hidden`}>
        {/* Subtle atmospheric radial depth glow behind the 3D stage */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 46% 52% at 70% 50%, rgba(224,74,58,0.12) 0%, rgba(242,169,59,0.05) 42%, transparent 74%)",
          }}
        />
        <BrandCanvas sectionRef={sectionRef} />

        {/* Dedicated left editorial stage on desktop, clean top stage on mobile — zero overlap with 3D monolith */}
        <div className="pointer-events-none relative z-10 mx-auto flex h-full max-w-[1180px] flex-col justify-start px-[clamp(16px,4vw,48px)] pt-24 md:justify-center md:pt-0">
          <div className="max-w-[460px]">
            <div className="mb-3.5 flex items-center gap-2 text-[11px] tracking-[0.22em] text-signal">
              <LiveDot />
              IN THREE DIMENSIONS
            </div>
            <h2 className="mb-4 max-w-[14ch] font-display text-[clamp(30px,4.4vw,54px)] leading-[1.03] font-extrabold tracking-[-0.025em]">
              <AccentText text="Built from parts, scroll by scroll." />
            </h2>
            <p
              className="m-0 max-w-[38ch] text-[13.5px] leading-[1.72] text-bone-dim"
              style={{ textWrap: "pretty" }}
            >
              Every storefront, booking flow, and payment step is engineered to
              lock together into one calm, dependable system.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
