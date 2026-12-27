"use client";

import Image from "next/image";

interface BuildMediaFrameProps {
  src: string;
  alt: string;
  frame?: "phone" | "landscape" | "contain";
  tone?: "dark" | "chalk";
  badge?: string;
  sizes?: string;
  aspectClass?: string;
}

export function BuildMediaFrame({
  src,
  alt,
  frame = "landscape",
  tone = "dark",
  badge,
  sizes = "(max-width: 768px) 100vw, 560px",
  aspectClass = "aspect-[16/10]",
}: BuildMediaFrameProps) {
  const isDark = tone === "dark";

  if (frame === "phone") {
    return (
      <div
        className={[
          "relative flex w-full items-center justify-center overflow-hidden border-b py-4",
          aspectClass,
          isDark
            ? "border-hairline bg-[radial-gradient(circle_at_50%_40%,rgba(224,74,58,0.16),rgba(10,11,15,0.98)_72%)]"
            : "border-chalk-hairline bg-[radial-gradient(circle_at_50%_38%,rgba(67,56,202,0.12),rgba(232,226,214,0.9)_72%)]",
        ].join(" ")}
      >
        {/* Sleek centered phone mockup framing portrait games & mobile apps */}
        <div className="relative h-full max-h-[260px] aspect-[9/18.5] overflow-hidden rounded-[20px] border-[3px] border-[#262934] bg-[#08090d] shadow-[0_18px_36px_rgba(0,0,0,0.48)] transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-[1.02]">
          {/* Subtle top speaker notch */}
          <div className="pointer-events-none absolute left-1/2 top-1.5 z-10 h-1 w-9 -translate-x-1/2 rounded-full bg-white/25" />
          <Image
            src={src}
            alt={alt}
            fill
            loading="lazy"
            sizes="220px"
            className="object-cover object-top"
          />
        </div>
        {badge && (
          <span className="absolute left-3 top-3 rounded-full border border-hairline bg-ink/88 px-3 py-1 font-mono text-[10px] font-semibold tracking-[0.14em] text-amber backdrop-blur-sm">
            {badge}
          </span>
        )}
      </div>
    );
  }

  return (
    <div
      className={[
        "relative w-full overflow-hidden border-b",
        aspectClass,
        isDark ? "border-hairline bg-[#0b0d13]" : "border-chalk-hairline bg-[#e9e4da]",
      ].join(" ")}
    >
      <Image
        src={src}
        alt={alt}
        fill
        loading="lazy"
        sizes={sizes}
        className={[
          "transition-transform duration-500 group-hover:scale-[1.03]",
          frame === "contain" ? "object-contain p-2" : "object-cover object-top",
        ].join(" ")}
      />
      {badge && (
        <span className="absolute left-3 top-3 rounded-full border border-hairline bg-ink/88 px-3 py-1 font-mono text-[10px] font-semibold tracking-[0.14em] text-amber backdrop-blur-sm">
          {badge}
        </span>
      )}
    </div>
  );
}
