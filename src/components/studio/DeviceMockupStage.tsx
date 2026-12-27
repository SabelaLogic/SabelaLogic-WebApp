"use client";


interface DeviceMockupStageProps {
  desktopImage: string;
  mobileImage: string;
  alt: string;
  accent?: string;
  theme?: "dark" | "light";
  compact?: boolean;
}

// Client screenshots ship a smaller "-sm" copy beside the full-size file.
// Offering both lets phones download the copy that matches the mockup size.
function smallVariant(src: string, fullWidth: number): string | undefined {
  if (!src.startsWith("/clients/") || !src.endsWith(".webp") || src.endsWith("-sm.webp")) return undefined;
  const smallWidth = fullWidth === 1100 ? 640 : 300;
  return `${src.slice(0, -5)}-sm.webp ${smallWidth}w, ${src} ${fullWidth}w`;
}

export function DeviceMockupStage({
  desktopImage,
  mobileImage,
  alt,
  accent = "#e04a3a",
  theme = "dark",
  compact = false,
}: DeviceMockupStageProps) {
  const isLight = theme === "light";

  return (
    <div
      className={[
        "relative flex w-full items-center justify-center overflow-hidden",
        compact ? "px-5 pb-8 pt-6" : "px-6 pb-10 pt-8 sm:px-8 sm:pb-11 sm:pt-9",
        isLight ? "bg-[#E6DED0]" : "bg-[#0B0A09]",
      ].join(" ")}
    >
      {/* Brand-accent ambient halo behind the hardware rig */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-10 top-1/2 h-36 -translate-y-1/2 rounded-full blur-3xl"
        style={{
          background: accent,
          opacity: isLight ? 0.16 : 0.22,
        }}
      />

      {/* Deep layered contact shadow on the studio floor */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-3 left-1/2 h-7 w-[82%] -translate-x-1/2 rounded-[999px] bg-black/55 blur-xl"
      />

      {/* Hardware assembly: Laptop/PC + floating Mobile Phone */}
      <div className="relative z-10 w-full max-w-[440px] pr-5 sm:pr-7">
        {/* Laptop Lid */}
        <div className="relative rounded-t-[10px] border border-[#3a3633] bg-[#141312] p-[5px] pb-[6px] shadow-[0_26px_55px_-12px_rgba(0,0,0,0.78),0_10px_24px_-8px_rgba(0,0,0,0.55)]">
          {/* Camera dot */}
          <div className="mx-auto mb-[4px] h-[3px] w-[3px] rounded-full bg-[#3f3c39]" />
          {/* Laptop Screen */}
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[4px] bg-ink">
            <img
              src={desktopImage}
              srcSet={smallVariant(desktopImage, 1100)}
              alt={alt + " desktop view"}
              loading="lazy"
              decoding="async"
              sizes="(max-width: 768px) 85vw, 440px"
              className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
            />
            {/* Subtle diagonal glass reflection */}
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(125deg,rgba(255,255,255,0.1)_0%,transparent_38%,transparent_100%)]" />
          </div>
        </div>

        {/* Laptop Anodized Base Chin */}
        <div className="relative mx-[-3%] h-[10px] rounded-b-[10px] border-t border-[#4b4743] bg-gradient-to-b from-[#33302d] via-[#1c1a19] to-[#11100f] shadow-[0_14px_24px_rgba(0,0,0,0.65)]">
          <div className="mx-auto h-[3px] w-12 rounded-b-[4px] bg-[#524d48]/70" />
        </div>

        {/* Overlapping Floating Mobile Phone Mockup */}
        <div className="absolute -bottom-3 right-0 z-20 w-[26%] min-w-[72px] max-w-[104px] rounded-[14px] border border-[#4a4540] bg-[#121110] p-[3.5px] shadow-[0_24px_44px_-6px_rgba(0,0,0,0.88),0_8px_18px_rgba(0,0,0,0.65)] transition-transform duration-500 group-hover:-translate-y-1.5">
          {/* Dynamic pill notch */}
          <div className="pointer-events-none absolute left-1/2 top-[6px] z-20 h-[4px] w-[26%] -translate-x-1/2 rounded-full bg-[#090908]" />
          <div className="relative aspect-[9/19] w-full overflow-hidden rounded-[10px] bg-ink">
            <img
              src={mobileImage}
              srcSet={smallVariant(mobileImage, 480)}
              alt={alt + " mobile view"}
              loading="lazy"
              decoding="async"
              sizes="110px"
              className="absolute inset-0 h-full w-full object-cover object-top"
            />
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(130deg,rgba(255,255,255,0.14)_0%,transparent_42%)]" />
          </div>
        </div>
      </div>
    </div>
  );
}
