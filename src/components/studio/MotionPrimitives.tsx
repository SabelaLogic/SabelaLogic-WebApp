"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * GSAP ScrollTrigger split-text headline: letters rise one by one while keeping
 * full accessible text in server HTML via aria-label + aria-hidden spans.
 */
export function SplitHeadline({
  text,
  as: Tag = "h2",
  className = "",
  highlightWord,
  highlightClass = "text-signal",
  immediate = false,
}: {
  text: string;
  as?: "h1" | "h2" | "h3";
  className?: string;
  highlightWord?: string;
  highlightClass?: string;
  immediate?: boolean;
}) {
  const ref = useRef<HTMLHeadingElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    const chars = el.querySelectorAll<HTMLElement>("[data-split-char]");
    if (!chars.length) return;

    const ctx = gsap.context(() => {
      if (immediate) {
        gsap.fromTo(
          chars,
          { yPercent: 115, opacity: 0.08 },
          {
            yPercent: 0,
            opacity: 1,
            stagger: 0.022,
            duration: 0.72,
            ease: "power3.out",
            clearProps: "transform",
          },
        );
      } else {
        gsap.fromTo(
          chars,
          { yPercent: 115, opacity: 0.08 },
          {
            yPercent: 0,
            opacity: 1,
            stagger: 0.02,
            duration: 0.68,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: el,
              start: "top 86%",
              once: true,
            },
          },
        );
      }
    }, el);

    return () => ctx.revert();
  }, [immediate, text]);

  const words = text.split(" ");

  return (
    <Tag ref={ref} aria-label={text} className={className}>
      {words.map((word, wIdx) => {
        const isAccent = highlightWord && word.toLowerCase().includes(highlightWord.toLowerCase());
        return (
          <span
            key={wIdx}
            aria-hidden="true"
            className="mr-[0.26em] inline-block whitespace-nowrap align-bottom"
          >
            {[...word].map((ch, cIdx) => (
              <span key={cIdx} className="inline-block overflow-hidden align-bottom">
                <span
                  data-split-char
                  className={["inline-block will-change-transform", isAccent ? highlightClass : ""].join(" ")}
                >
                  {ch}
                </span>
              </span>
            ))}
          </span>
        );
      })}
    </Tag>
  );
}

/**
 * GSAP ScrollTrigger scrubbed parallax layer.
 * Positive speed moves downward on scroll, negative moves upward.
 */
export function ParallaxLayer({
  children,
  speed = -18,
  className = "",
}: {
  children: React.ReactNode;
  speed?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { yPercent: -speed / 2 },
        {
          yPercent: speed / 2,
          ease: "none",
          scrollTrigger: {
            trigger: el.parentElement || el,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );
    }, el);

    return () => ctx.revert();
  }, [speed]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
