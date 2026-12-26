"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export type BridgeDirection = "dark-to-light" | "light-to-dark";

/**
 * 1. AtmosphericDissolveBridge
 * Symbiotically draws warm chalk pigment & amber glow out of the dark portrait/silo
 * and dissolves smoothly into archival chalk paper (or back into obsidian).
 */
export function AtmosphericDissolveBridge({ direction }: { direction: BridgeDirection }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const glowY = useTransform(scrollYProgress, [0, 1], [-26, 26]);
  const glowOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.25, 0.88, 0.25]);

  const gradient =
    direction === "dark-to-light"
      ? "linear-gradient(180deg, #080807 0%, #141311 18%, #34302b 38%, #776f65 56%, #bbb2a4 74%, #e5ded1 89%, #f4efe6 100%)"
      : "linear-gradient(180deg, #f4efe6 0%, #e5ded1 12%, #bbb2a4 28%, #776f65 48%, #34302b 68%, #141311 86%, #080807 100%)";

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="relative h-28 w-full overflow-hidden sm:h-40"
      style={{ background: gradient }}
    >
      <motion.div
        style={{ y: glowY, opacity: glowOpacity }}
        className="pointer-events-none absolute inset-x-0 top-1/2 mx-auto h-36 max-w-4xl -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(224,74,58,0.18),rgba(242,169,59,0.11)_45%,transparent_72%)] blur-2xl"
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2'/%3E%3C/filter%3E%3Crect width='180' height='180' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />
    </div>
  );
}

/**
 * 2. HoneycombHexLiftBridge
 * Scroll-choreographed 3D staggered hexagonal honeycomb grid where selected tiles
 * physically lift off the surface (translate3d, rotateX/Y, soft drop shadow & metallic rim)
 * in a diagonal bottom-left -> top-right wave, bridging warm chalk paper into sculptural obsidian.
 */
const HEX_ROWS_LIGHT_TO_DARK = [
  { bg: "#F4EFE6", border: "rgba(17,16,14,0.09)", rim: "rgba(255,255,255,0.75)" },
  { bg: "#DDD5C6", border: "rgba(17,16,14,0.14)", rim: "rgba(242,169,59,0.42)" },
  { bg: "#9A9184", border: "rgba(242,239,233,0.18)", rim: "rgba(224,74,58,0.48)" },
  { bg: "#443F39", border: "rgba(242,239,233,0.16)", rim: "rgba(224,74,58,0.45)" },
  { bg: "#171614", border: "rgba(242,239,233,0.12)", rim: "rgba(242,169,59,0.34)" },
  { bg: "#080807", border: "rgba(242,239,233,0.08)", rim: "rgba(242,239,233,0.14)" },
];

const HEX_COLS = 11;

function HexTile({
  row,
  col,
  totalRows,
  palette,
  lifted,
  accent,
  scrollYProgress,
}: {
  row: number;
  col: number;
  totalRows: number;
  palette: { bg: string; border: string; rim: string };
  lifted: boolean;
  accent: boolean;
  scrollYProgress: ReturnType<typeof useScroll>["scrollYProgress"];
}) {
  const diag = ((totalRows - 1 - row) * 0.55 + col * 0.45) / (totalRows + HEX_COLS * 0.45);
  const start = Math.max(0, Math.min(0.55, diag * 0.52));
  const end = Math.min(1, start + 0.45);

  const y = useTransform(scrollYProgress, [start, end], [0, lifted ? -20 : -4]);
  const rotateX = useTransform(scrollYProgress, [start, end], [0, lifted ? 18 : 4]);
  const rotateY = useTransform(scrollYProgress, [start, end], [0, lifted ? (col % 2 === 0 ? -12 : 12) : 0]);
  const scale = useTransform(scrollYProgress, [start, end], [1, lifted ? 1.1 : 1.01]);

  const tileShadow = lifted
    ? "inset 0 1px 0 " + palette.rim + ", 0 16px 30px rgba(0,0,0,0.38)"
    : "inset 0 0 0 1px " + palette.border;
  const tileSheen = lifted
    ? "linear-gradient(135deg, " + palette.rim + " 0%, transparent 48%, rgba(0,0,0,0.2) 100%)"
    : "linear-gradient(160deg, rgba(255,255,255,0.06) 0%, transparent 55%)";

  return (
    <motion.div
      style={{ y, rotateX, rotateY, scale, transformStyle: "preserve-3d" }}
      className="relative aspect-[1/1.12] w-full"
    >
      {lifted && (
        <div className="sl-hex-tile pointer-events-none absolute inset-0 translate-y-3 scale-[0.94] bg-black/45 blur-[6px]" />
      )}
      <div
        className="sl-hex-tile relative flex h-full w-full items-center justify-center transition-colors duration-300"
        style={{ backgroundColor: palette.bg, boxShadow: tileShadow }}
      >
        <div className="pointer-events-none absolute inset-0" style={{ background: tileSheen }} />
        {accent && (
          <span
            className="h-1.5 w-1.5 rounded-full"
            style={{
              backgroundColor: row % 2 === 0 ? "#e04a3a" : "#f2a93b",
              boxShadow: row % 2 === 0 ? "0 0 12px rgba(224,74,58,0.9)" : "0 0 12px rgba(242,169,59,0.85)",
            }}
          />
        )}
      </div>
    </motion.div>
  );
}

export function HoneycombHexLiftBridge({ direction }: { direction: BridgeDirection }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });

  const rows =
    direction === "light-to-dark"
      ? HEX_ROWS_LIGHT_TO_DARK
      : [...HEX_ROWS_LIGHT_TO_DARK].reverse();

  const topColor = direction === "light-to-dark" ? "#F4EFE6" : "#080807";
  const bottomColor = direction === "light-to-dark" ? "#080807" : "#F4EFE6";
  const bgGrad = "linear-gradient(180deg, " + topColor + " 0%, " + topColor + " 18%, " + bottomColor + " 82%, " + bottomColor + " 100%)";

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="relative w-full overflow-hidden py-6 sm:py-8"
      style={{ background: bgGrad, perspective: "1100px" }}
    >
      <div className="mx-auto max-w-[1480px] px-2 sm:px-4">
        <div className="flex flex-col">
          {rows.map((palette, rowIdx) => (
            <div
              key={rowIdx}
              className="grid grid-cols-7 gap-1.5 sm:grid-cols-11 sm:gap-2"
              style={{
                marginTop: rowIdx === 0 ? 0 : "-1.65%",
                transform: rowIdx % 2 === 1 ? "translateX(3.8%)" : "translateX(-1%)",
              }}
            >
              {Array.from({ length: HEX_COLS }).map((_, colIdx) => {
                const hiddenMobile = colIdx >= 7 ? "hidden sm:block" : "";
                const isLifted =
                  rowIdx >= 1 &&
                  rowIdx <= 4 &&
                  ((rowIdx + colIdx) % 3 === 0 || (rowIdx === 2 && colIdx === 5));
                const isAccent =
                  (rowIdx === 2 && (colIdx === 2 || colIdx === 8)) ||
                  (rowIdx === 3 && (colIdx === 5 || colIdx === 9));

                return (
                  <div key={colIdx} className={hiddenMobile}>
                    <HexTile
                      row={rowIdx}
                      col={colIdx}
                      totalRows={rows.length}
                      palette={palette}
                      lifted={isLifted}
                      accent={isAccent}
                      scrollYProgress={scrollYProgress}
                    />
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/**
 * 3. DepthOfFieldParallaxBridge
 * Opposing horizontal drifts (background drifts right -> left crisply; foreground soft-focus
 * aperture strata drift left -> right) echoing the exiting room's depth while opening into the next.
 */
export function DepthOfFieldParallaxBridge({ direction }: { direction: BridgeDirection }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });

  const bgShiftX = useTransform(scrollYProgress, [0, 1], [70, -70]);
  const midShiftY = useTransform(scrollYProgress, [0, 1], [38, -38]);
  const fgShiftX = useTransform(scrollYProgress, [0, 1], [-95, 95]);
  const fgBlur = useTransform(scrollYProgress, [0, 0.5, 1], ["blur(5px)", "blur(1.5px)", "blur(6px)"]);

  const isDarkToLight = direction === "dark-to-light";
  const fromBg = isDarkToLight ? "#080807" : "#F4EFE6";
  const toBg = isDarkToLight ? "#F4EFE6" : "#080807";
  const bgGrad = "linear-gradient(180deg, " + fromBg + " 0%, " + fromBg + " 28%, " + toBg + " 74%, " + toBg + " 100%)";

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="relative h-36 w-full overflow-hidden sm:h-48"
      style={{ background: bgGrad }}
    >
      <motion.div
        style={{ x: bgShiftX }}
        className="pointer-events-none absolute inset-x-[-10%] top-[22%] h-[1px] bg-gradient-to-r from-transparent via-signal/45 to-transparent"
      />
      <motion.div
        style={{ x: bgShiftX }}
        className="pointer-events-none absolute inset-x-[-10%] top-[44%] flex justify-around opacity-40"
      >
        {[0, 1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="h-14 w-36 rounded-[2px] border"
            style={{
              borderColor: isDarkToLight ? "rgba(242,239,233,0.18)" : "rgba(17,16,14,0.16)",
              background: isDarkToLight
                ? "linear-gradient(180deg, rgba(244,239,230,0.09), transparent)"
                : "linear-gradient(180deg, rgba(8,8,7,0.08), transparent)",
            }}
          />
        ))}
      </motion.div>

      <motion.div
        style={{ y: midShiftY }}
        className="pointer-events-none absolute inset-x-0 top-1/2 mx-auto h-16 max-w-5xl -translate-y-1/2 rounded-full"
      >
        <div
          className="h-full w-full rounded-full opacity-55"
          style={{
            background: isDarkToLight
              ? "linear-gradient(90deg, transparent, rgba(244,239,230,0.22) 30%, rgba(242,169,59,0.2) 55%, transparent)"
              : "linear-gradient(90deg, transparent, rgba(8,8,7,0.22) 35%, rgba(224,74,58,0.16) 65%, transparent)",
            filter: "blur(18px)",
          }}
        />
      </motion.div>

      <motion.div
        style={{ x: fgShiftX, filter: fgBlur }}
        className="pointer-events-none absolute inset-x-[-12%] bottom-[16%] flex justify-between gap-8 px-8"
      >
        <div
          className="h-10 w-56 rounded-full"
          style={{
            background: isDarkToLight
              ? "linear-gradient(90deg, rgba(244,239,230,0.4), rgba(224,74,58,0.18))"
              : "linear-gradient(90deg, rgba(8,8,7,0.45), rgba(242,169,59,0.18))",
          }}
        />
        <div
          className="hidden h-8 w-72 rounded-full sm:block"
          style={{
            background: isDarkToLight
              ? "linear-gradient(90deg, rgba(242,169,59,0.22), rgba(244,239,230,0.48))"
              : "linear-gradient(90deg, rgba(224,74,58,0.22), rgba(8,8,7,0.48))",
          }}
        />
        <div
          className="h-10 w-44 rounded-full"
          style={{
            background: isDarkToLight
              ? "linear-gradient(90deg, rgba(244,239,230,0.35), transparent)"
              : "linear-gradient(90deg, rgba(8,8,7,0.4), transparent)",
          }}
        />
      </motion.div>
    </div>
  );
}

/**
 * 4. KineticLouvreBridge
 * Staggered architectural vertical louver blades that sweep & rise in sequence across
 * the viewport, transforming the exiting architectural grid into the entering room.
 */
const BLADE_COUNT = 12;

function LouvreBlade({
  index,
  direction,
  scrollYProgress,
}: {
  index: number;
  direction: BridgeDirection;
  scrollYProgress: ReturnType<typeof useScroll>["scrollYProgress"];
}) {
  const step = index / BLADE_COUNT;
  const start = step * 0.42;
  const end = Math.min(1, start + 0.55);

  const scaleY = useTransform(scrollYProgress, [start, end], [0.18, 1]);
  const rotate = useTransform(scrollYProgress, [start, end], [index % 2 === 0 ? -7 : 7, 0]);
  const opacity = useTransform(scrollYProgress, [start, end], [0.35, 1]);

  const toBg = direction === "light-to-dark" ? "#080807" : "#F4EFE6";
  const accentLine = index === 3 || index === 8 ? "#e04a3a" : index === 5 ? "#f2a93b" : "transparent";

  return (
    <motion.div
      style={{
        scaleY,
        rotate,
        opacity,
        transformOrigin: "bottom center",
        backgroundColor: toBg,
        borderTop: accentLine !== "transparent" ? "2px solid " + accentLine : undefined,
      }}
      className="h-full flex-1 rounded-t-[2px]"
    />
  );
}

export function KineticLouvreBridge({ direction }: { direction: BridgeDirection }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const fromBg = direction === "light-to-dark" ? "#F4EFE6" : "#080807";

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="relative h-24 w-full overflow-hidden sm:h-32"
      style={{ backgroundColor: fromBg }}
    >
      <div className="flex h-full w-full items-end gap-[3px] px-1">
        {Array.from({ length: BLADE_COUNT }).map((_, i) => (
          <LouvreBlade key={i} index={i} direction={direction} scrollYProgress={scrollYProgress} />
        ))}
      </div>
    </div>
  );
}
