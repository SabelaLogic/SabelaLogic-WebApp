"use client";

import { motion } from "framer-motion";

export function BouncyFlatShapes({ variant = "chalk" }: { variant?: "chalk" | "dark" }) {
  const isChalk = variant === "chalk";

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* 1. Stretchy crimson flat capsule — top right */}
      <motion.div
        tabIndex={-1}
        className="pointer-events-auto absolute right-[6%] top-[10%] h-14 w-36 cursor-pointer rounded-full sm:h-16 sm:w-44"
        style={{ backgroundColor: isChalk ? "#e04a3a" : "rgba(224,74,58,0.85)" }}
        animate={{
          scaleX: [1, 1.18, 0.9, 1.08, 1],
          scaleY: [1, 0.84, 1.14, 0.94, 1],
          rotate: [-8, -3, -11, -8],
          y: [0, -10, 6, 0],
        }}
        whileHover={{ scaleX: 1.32, scaleY: 0.74, rotate: 0 }}
        whileTap={{ scaleX: 0.8, scaleY: 1.25 }}
        transition={{
          duration: 6.4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* 2. Bouncy ochre/amber disc — left mid */}
      <motion.div
        tabIndex={-1}
        className="pointer-events-auto absolute left-[3%] top-[34%] h-20 w-20 cursor-pointer rounded-full sm:h-24 sm:w-24"
        style={{ backgroundColor: "#f2a93b" }}
        animate={{
          scaleX: [1, 0.88, 1.16, 1],
          scaleY: [1, 1.16, 0.86, 1],
          y: [0, -16, 4, 0],
        }}
        whileHover={{ scaleX: 1.28, scaleY: 0.76 }}
        whileTap={{ scaleX: 0.78, scaleY: 1.26 }}
        transition={{
          duration: 5.2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* 3. Emerald organic stretched arch pill — bottom right */}
      <motion.div
        tabIndex={-1}
        className="pointer-events-auto absolute bottom-[8%] right-[12%] h-12 w-28 cursor-pointer rounded-[28px] sm:h-14 sm:w-36"
        style={{ backgroundColor: isChalk ? "#22a06b" : "#34d399" }}
        animate={{
          scaleX: [1, 1.22, 0.92, 1],
          scaleY: [1, 0.82, 1.1, 1],
          rotate: [10, 4, 14, 10],
        }}
        whileHover={{ scaleX: 1.35, scaleY: 0.72, rotate: -4 }}
        transition={{
          duration: 5.8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* 4. Flat obsidian / chalk graphic half-disc — bottom left */}
      <motion.div
        tabIndex={-1}
        className="pointer-events-auto hidden cursor-pointer rounded-t-full sm:block sm:h-16 sm:w-32"
        style={{
          position: "absolute",
          bottom: "12%",
          left: "8%",
          backgroundColor: isChalk ? "#11100e" : "#f4efe6",
          opacity: isChalk ? 0.14 : 0.12,
        }}
        animate={{
          scaleX: [1, 1.14, 0.94, 1],
          scaleY: [1, 0.86, 1.12, 1],
        }}
        whileHover={{ scaleX: 1.28, scaleY: 0.76, opacity: 0.35 }}
        transition={{
          duration: 7.2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </div>
  );
}
