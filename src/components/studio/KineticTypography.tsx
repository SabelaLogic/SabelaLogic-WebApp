"use client";

import { motion } from "framer-motion";

/** 1. Warm Chalk Manifesto: Word-by-word upward lift & ink-opacity reveal */
export function WordLiftReveal({
  text,
  className = "",
  highlightWord,
}: {
  text: string;
  className?: string;
  highlightWord?: string;
}) {
  const words = text.split(" ");
  return (
    <span className={className}>
      {words.map((word, idx) => {
        const isAccent = highlightWord && word.toLowerCase().includes(highlightWord.toLowerCase());
        return (
          <span key={idx} className="mr-[0.26em] inline-block overflow-hidden align-bottom">
            <motion.span
              className={["inline-block", isAccent ? "text-chalk-signal" : ""].join(" ")}
              initial={{ y: "105%", opacity: 0.12, rotate: 2.5 }}
              whileInView={{ y: "0%", opacity: 1, rotate: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: 0.72,
                delay: idx * 0.055,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {word}
            </motion.span>
          </span>
        );
      })}
    </span>
  );
}

/** 2. Sculptural 3D Dark Room: 3D perspective split-line flip-in */
export function PerspectiveSplitFlip({
  lines,
  className = "",
}: {
  lines: string[];
  className?: string;
}) {
  return (
    <span className={className} style={{ perspective: "900px", display: "block" }}>
      {lines.map((line, idx) => (
        <span key={idx} className="block overflow-hidden">
          <motion.span
            className="block origin-bottom"
            initial={{ opacity: 0, rotateX: -62, y: 34 }}
            whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{
              duration: 0.85,
              delay: idx * 0.14,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

/** 3. Modernist Doorways Silo: Elastic spring bounce word pop-in + hover squash/stretch */
export function ElasticBounceHeading({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const words = text.split(" ");
  return (
    <span className={className}>
      {words.map((word, idx) => (
        <motion.span
          key={idx}
          className="mr-[0.26em] inline-block cursor-default"
          initial={{ opacity: 0, scale: 0.78, y: 26 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          whileHover={{ scaleX: 1.12, scaleY: 0.9, color: "#c23627" }}
          viewport={{ once: true, amount: "some" }}
          transition={{
            type: "spring",
            stiffness: 290,
            damping: 13,
            delay: idx * 0.06,
          }}
        >
          {word}
        </motion.span>
      ))}
    </span>
  );
}

/** 4. Solo Architect Closing Silo: Cinematic staggered line-mask reveal + accent rule sweep */
export function CinematicMaskLine({
  lines,
  className = "",
  showRule = true,
}: {
  lines: string[];
  className?: string;
  showRule?: boolean;
}) {
  return (
    <span className="block">
      <span className={className}>
        {lines.map((line, idx) => (
          <span key={idx} className="block overflow-hidden">
            <motion.span
              className="block"
              initial={{ y: "115%", opacity: 0 }}
              whileInView={{ y: "0%", opacity: 1 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: 0.78,
                delay: idx * 0.12,
                ease: [0.19, 1, 0.22, 1],
              }}
            >
              {line}
            </motion.span>
          </span>
        ))}
      </span>
      {showRule && (
        <motion.span
          aria-hidden="true"
          className="mt-5 block h-[2px] w-28 origin-left bg-gradient-to-r from-signal via-amber to-transparent"
          initial={{ scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.9, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
        />
      )}
    </span>
  );
}
