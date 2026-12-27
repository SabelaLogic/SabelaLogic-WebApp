"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const SILO_FONT_MAP: Record<string, string> = {
  "font-syne": "Syne:wght@700;800",
  "font-cormorant": "Cormorant+Garamond:ital,wght@0,600;1,500;1,600",
  "font-bricolage": "Bricolage+Grotesque:wght@700",
  "font-space": "Space+Grotesk:wght@700",
  "font-fraunces": "Fraunces:wght@700",
  "font-archivo": "Archivo+Black",
  "font-instrument": "Instrument+Serif:ital@0;1",
  "font-outfit": "Outfit:wght@700",
  "font-chakra": "Chakra+Petch:wght@600",
  "font-unbounded": "Unbounded:wght@700",
};
const loadedFonts = new Set<string>();

function ensureSiloFont(className: string) {
  for (const [cls, spec] of Object.entries(SILO_FONT_MAP)) {
    if (className.includes(cls) && !loadedFonts.has(cls)) {
      loadedFonts.add(cls);
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = `https://fonts.googleapis.com/css2?family=${spec}&display=swap`;
      document.head.appendChild(link);
    }
  }
}

function useSiloFontOnApproach(
  ref: React.RefObject<HTMLElement | null>,
  className: string,
  immediate = false,
) {
  useEffect(() => {
    startPageDisplayFontLoader();
    const el = ref.current;
    if (!el) return;
    const needsFont = Object.keys(SILO_FONT_MAP).some((cls) => className.includes(cls));
    if (!needsFont) return;
    if (immediate) {
      ensureSiloFont(className);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          ensureSiloFont(className);
          io.disconnect();
        }
      },
      { rootMargin: "420px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, className, immediate]);
}


const DISPLAY_FONT_SELECTOR = Object.keys(SILO_FONT_MAP)
  .map((cls) => `.${cls}`)
  .join(",");
let pageFontLoaderStarted = false;

/**
 * Page-wide on-demand loader: watches every element that carries a display
 * font class (not only the animated headline components) and loads that
 * family once the element approaches the viewport. A MutationObserver picks
 * up elements added later by filters or client-side navigation.
 */
function startPageDisplayFontLoader() {
  if (pageFontLoaderStarted || typeof window === "undefined" || typeof IntersectionObserver === "undefined") return;
  pageFontLoaderStarted = true;

  const watching = new WeakSet<Element>();
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        ensureSiloFont(Array.from(entry.target.classList).join(" "));
        watching.delete(entry.target);
        io.unobserve(entry.target);
      }
    },
    { rootMargin: "420px 0px" },
  );

  const consider = (el: Element) => {
    if (watching.has(el)) return;
    const pending = Object.keys(SILO_FONT_MAP).some(
      (cls) => el.classList.contains(cls) && !loadedFonts.has(cls),
    );
    if (!pending) return;
    watching.add(el);
    io.observe(el);
  };

  const scan = (root: Element | Document) => {
    if (root instanceof Element && root.matches(DISPLAY_FONT_SELECTOR)) consider(root);
    root.querySelectorAll(DISPLAY_FONT_SELECTOR).forEach(consider);
  };

  const mo = new MutationObserver((records) => {
    for (const record of records) {
      if (record.type === "attributes") {
        consider(record.target as Element);
        continue;
      }
      record.addedNodes.forEach((node) => {
        if (node instanceof Element) scan(node);
      });
    }
  });

  const begin = () => {
    scan(document);
    mo.observe(document.documentElement, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["class"],
    });
  };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", begin, { once: true });
  } else {
    begin();
  }
}

/**
 * 1. SplitHeadline — Rising letters one by one (GSAP ScrollTrigger).
 * Keeps full accessible text in server HTML via aria-label + aria-hidden spans.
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
  useSiloFontOnApproach(ref, className, immediate);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const chars = el.querySelectorAll<HTMLElement>("[data-split-char]");
    if (!chars.length) return;

    const ctx = gsap.context(() => {
      const anim = {
        yPercent: 0,
        opacity: 1,
        stagger: immediate ? 0.02 : 0.018,
        duration: immediate ? 0.7 : 0.65,
        ease: "power3.out",
        clearProps: "transform",
      };
      if (immediate) {
        gsap.fromTo(chars, { yPercent: 110, opacity: 0.12 }, anim);
      } else {
        gsap.fromTo(chars, { yPercent: 110, opacity: 0.12 }, {
          ...anim,
          scrollTrigger: { trigger: el, start: "top 92%", once: true },
        });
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
 * 2. OutlineToFillHeading — Wireframe stroke text that fills to solid ink/bone on scroll.
 */
export function OutlineToFillHeading({
  text,
  as: Tag = "h2",
  className = "",
  highlightWord,
  highlightClass = "text-chalk-signal",
}: {
  text: string;
  as?: "h1" | "h2" | "h3";
  className?: string;
  highlightWord?: string;
  highlightClass?: string;
}) {
  const ref = useRef<HTMLHeadingElement | null>(null);
  useSiloFontOnApproach(ref, className);
  const [filled, setFilled] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setFilled(true);
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { y: 26, letterSpacing: "0.02em" },
        {
          y: 0,
          letterSpacing: "-0.025em",
          duration: 0.8,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: el,
            start: "top 92%",
            once: true,
            onEnter: () => setFilled(true),
          },
        },
      );
    }, el);

    return () => ctx.revert();
  }, [text]);

  const words = text.split(" ");
  return (
    <Tag ref={ref} aria-label={text} className={className}>
      {words.map((word, idx) => {
        const isAccent = highlightWord && word.toLowerCase().includes(highlightWord.toLowerCase());
        return (
          <span
            key={idx}
            aria-hidden="true"
            data-filled={filled ? "true" : "false"}
            style={{ transitionDelay: `${idx * 55}ms` }}
            className={[
              "sl-outline-word mr-[0.24em] inline-block",
              isAccent ? highlightClass : "",
            ].join(" ")}
          >
            {word}
          </span>
        );
      })}
    </Tag>
  );
}

/**
 * 3. UnderlineDrawHeading — Crisp word glide with an animated architectural SVG underline on the key word.
 */
export function UnderlineDrawHeading({
  text,
  as: Tag = "h2",
  className = "",
  highlightWord,
  highlightClass = "text-amber",
  underlineColor = "#f2a93b",
}: {
  text: string;
  as?: "h1" | "h2" | "h3";
  className?: string;
  highlightWord?: string;
  highlightClass?: string;
  underlineColor?: string;
}) {
  const ref = useRef<HTMLHeadingElement | null>(null);
  useSiloFontOnApproach(ref, className);
  const pathRef = useRef<SVGPathElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const words = el.querySelectorAll<HTMLElement>("[data-ul-word]");
    const ctx = gsap.context(() => {
      gsap.fromTo(
        words,
        { y: 22, opacity: 0.15 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.045,
          duration: 0.72,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: { trigger: el, start: "top 92%", once: true },
        },
      );
      if (pathRef.current) {
        const len = pathRef.current.getTotalLength();
        gsap.set(pathRef.current, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(pathRef.current, {
          strokeDashoffset: 0,
          duration: 0.95,
          delay: 0.25,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        });
      }
    }, el);

    return () => ctx.revert();
  }, [text]);

  const words = text.split(" ");
  let underlinedOnce = false;

  return (
    <Tag ref={ref} aria-label={text} className={className}>
      {words.map((word, idx) => {
        const isAccent =
          !underlinedOnce &&
          highlightWord &&
          word.toLowerCase().includes(highlightWord.toLowerCase());
        if (isAccent) underlinedOnce = true;

        return (
          <span
            key={idx}
            aria-hidden="true"
            data-ul-word
            className={[
              "relative mr-[0.24em] inline-block",
              isAccent ? highlightClass : "",
            ].join(" ")}
          >
            {word}
            {isAccent && (
              <svg
                viewBox="0 0 180 14"
                fill="none"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-1.5 left-0 h-[0.22em] w-full overflow-visible"
              >
                <path
                  ref={pathRef}
                  d="M2 10.5C42 3.5 118 2 178 9.5"
                  stroke={underlineColor}
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            )}
          </span>
        );
      })}
    </Tag>
  );
}

/**
 * 4. ScrollColourShiftHeading — Scrubbed dual-tone colour shift & subtle tracking breathe on scroll.
 */
export function ScrollColourShiftHeading({
  text,
  as: Tag = "h2",
  className = "",
  highlightWord,
  fromColor = "#0f766e",
  toColor = "#c23627",
}: {
  text: string;
  as?: "h1" | "h2" | "h3";
  className?: string;
  highlightWord?: string;
  fromColor?: string;
  toColor?: string;
}) {
  const ref = useRef<HTMLHeadingElement | null>(null);
  useSiloFontOnApproach(ref, className);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const accent = el.querySelector<HTMLElement>("[data-shift-accent]");
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { y: 24, opacity: 0.2 },
        {
          y: 0,
          opacity: 1,
          duration: 0.72,
          ease: "power2.out",
          clearProps: "transform",
          scrollTrigger: { trigger: el, start: "top 92%", once: true },
        },
      );
      if (accent) {
        gsap.fromTo(
          accent,
          { color: fromColor },
          {
            color: toColor,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
              end: "bottom 25%",
              scrub: true,
            },
          },
        );
      }
    }, el);

    return () => ctx.revert();
  }, [text, fromColor, toColor]);

  const words = text.split(" ");
  return (
    <Tag ref={ref} aria-label={text} className={className}>
      {words.map((word, idx) => {
        const isAccent = highlightWord && word.toLowerCase().includes(highlightWord.toLowerCase());
        return (
          <span
            key={idx}
            aria-hidden="true"
            data-shift-accent={isAccent ? "true" : undefined}
            style={isAccent ? { color: fromColor } : undefined}
            className="mr-[0.24em] inline-block"
          >
            {word}
          </span>
        );
      })}
    </Tag>
  );
}

/**
 * 5. GradientSweepHeading — Animated luminous gradient sweep across the key phrase + clip wipe reveal.
 */
export function GradientSweepHeading({
  text,
  as: Tag = "h2",
  className = "",
  highlightWord,
  gradient = "linear-gradient(110deg, #34d399 0%, #eab308 48%, #e04a3a 100%)",
}: {
  text: string;
  as?: "h1" | "h2" | "h3";
  className?: string;
  highlightWord?: string;
  gradient?: string;
}) {
  const ref = useRef<HTMLHeadingElement | null>(null);
  useSiloFontOnApproach(ref, className);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { clipPath: "inset(0 18% 0 0)", y: 20, opacity: 0.2 },
        {
          clipPath: "inset(0 0% 0 0)",
          y: 0,
          opacity: 1,
          duration: 0.85,
          ease: "power3.out",
          clearProps: "transform,clipPath",
          scrollTrigger: { trigger: el, start: "top 92%", once: true },
        },
      );
    }, el);

    return () => ctx.revert();
  }, [text]);

  const words = text.split(" ");
  return (
    <Tag ref={ref} aria-label={text} className={className}>
      {words.map((word, idx) => {
        const isAccent = highlightWord && word.toLowerCase().includes(highlightWord.toLowerCase());
        return (
          <span
            key={idx}
            aria-hidden="true"
            style={isAccent ? { backgroundImage: gradient } : undefined}
            className={[
              "mr-[0.24em] inline-block",
              isAccent ? "sl-gradient-text" : "",
            ].join(" ")}
          >
            {word}
          </span>
        );
      })}
    </Tag>
  );
}

/**
 * 6. MagneticLettersHeading — 3D rotateX flip entrance + subtle pointer-magnetic pull on desktop hover.
 */
export function MagneticLettersHeading({
  text,
  as: Tag = "h2",
  className = "",
  highlightWord,
  highlightClass = "text-blue",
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
  useSiloFontOnApproach(ref, className, immediate);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const words = el.querySelectorAll<HTMLElement>("[data-mag-word]");
    const ctx = gsap.context(() => {
      const anim = {
        rotateX: 0,
        y: 0,
        opacity: 1,
        stagger: 0.05,
        duration: 0.72,
        ease: "power3.out",
        clearProps: "transform",
      };
      if (immediate) {
        gsap.fromTo(words, { rotateX: -55, y: 24, opacity: 0.15 }, anim);
      } else {
        gsap.fromTo(words, { rotateX: -55, y: 24, opacity: 0.15 }, {
          ...anim,
          scrollTrigger: { trigger: el, start: "top 92%", once: true },
        });
      }
    }, el);

    const isFine = window.matchMedia("(pointer: fine)").matches;
    if (!isFine) return () => ctx.revert();

    const onMove = (e: PointerEvent) => {
      words.forEach((w) => {
        const rect = w.getBoundingClientRect();
        const dx = e.clientX - (rect.left + rect.width / 2);
        const dy = e.clientY - (rect.top + rect.height / 2);
        const dist = Math.hypot(dx, dy);
        if (dist < 160) {
          const pull = (1 - dist / 160) * 6;
          gsap.to(w, { x: (dx / (dist || 1)) * pull, y: (dy / (dist || 1)) * pull, duration: 0.3, overwrite: "auto" });
        } else {
          gsap.to(w, { x: 0, y: 0, duration: 0.45, overwrite: "auto" });
        }
      });
    };
    const onLeave = () => {
      gsap.to(words, { x: 0, y: 0, duration: 0.45, ease: "power2.out", overwrite: "auto" });
    };

    el.addEventListener("pointermove", onMove, { passive: true });
    el.addEventListener("pointerleave", onLeave, { passive: true });
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      ctx.revert();
    };
  }, [immediate, text]);

  const words = text.split(" ");
  return (
    <Tag ref={ref} aria-label={text} style={{ perspective: "900px" }} className={className}>
      {words.map((word, idx) => {
        const isAccent = highlightWord && word.toLowerCase().includes(highlightWord.toLowerCase());
        return (
          <span
            key={idx}
            aria-hidden="true"
            data-mag-word
            className={[
              "mr-[0.24em] inline-block origin-bottom will-change-transform",
              isAccent ? highlightClass : "",
            ].join(" ")}
          >
            {word}
          </span>
        );
      })}
    </Tag>
  );
}

/**
 * 7. KineticMaskHeading — Alternating directional horizontal mask slide + breathing scale accent.
 */
export function KineticMaskHeading({
  text,
  as: Tag = "h2",
  className = "",
  highlightWord,
  highlightClass = "text-chalk-signal",
}: {
  text: string;
  as?: "h1" | "h2" | "h3";
  className?: string;
  highlightWord?: string;
  highlightClass?: string;
}) {
  const ref = useRef<HTMLHeadingElement | null>(null);
  useSiloFontOnApproach(ref, className);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const words = el.querySelectorAll<HTMLElement>("[data-km-word]");
    const ctx = gsap.context(() => {
      words.forEach((w, idx) => {
        gsap.fromTo(
          w,
          { x: idx % 2 === 0 ? -18 : 18, opacity: 0.15 },
          {
            x: 0,
            opacity: 1,
            duration: 0.72,
            delay: idx * 0.04,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: { trigger: el, start: "top 92%", once: true },
          },
        );
      });
    }, el);

    return () => ctx.revert();
  }, [text]);

  const words = text.split(" ");
  return (
    <Tag ref={ref} aria-label={text} className={className}>
      {words.map((word, idx) => {
        const isAccent = highlightWord && word.toLowerCase().includes(highlightWord.toLowerCase());
        return (
          <span
            key={idx}
            aria-hidden="true"
            data-km-word
            className={[
              "mr-[0.24em] inline-block",
              isAccent ? `sl-breathe-accent ${highlightClass}` : "",
            ].join(" ")}
          >
            {word}
          </span>
        );
      })}
    </Tag>
  );
}

/**
 * 8. ScrambleDecodeHeading — Technical glyph decode reveal on scroll (SSR renders full real text).
 */
const GLYPHS = "ABCDEFGHJKLMNPQRSTUVWXYZ0123456789/#";

export function ScrambleDecodeHeading({
  text,
  as: Tag = "h2",
  className = "",
  highlightWord,
  highlightClass = "text-emerald",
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
  useSiloFontOnApproach(ref, className, immediate);
  const [displayText, setDisplayText] = useState(text);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let rafId = 0;
    const runDecode = () => {
      const start = performance.now();
      const duration = 680;
      const tick = (now: number) => {
        const p = Math.min((now - start) / duration, 1);
        const revealed = Math.floor(p * text.length);
        const next = [...text]
          .map((ch, idx) => {
            if (ch === " " || ch === "." || ch === "," || idx < revealed) return ch;
            return GLYPHS[(idx + Math.floor(now / 45)) % GLYPHS.length];
          })
          .join("");
        setDisplayText(next);
        if (p < 1) {
          rafId = requestAnimationFrame(tick);
        } else {
          setDisplayText(text);
        }
      };
      rafId = requestAnimationFrame(tick);
    };

    if (immediate) {
      runDecode();
      return () => cancelAnimationFrame(rafId);
    }

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: "top 92%",
      once: true,
      onEnter: runDecode,
    });
    return () => {
      trigger.kill();
      cancelAnimationFrame(rafId);
    };
  }, [immediate, text]);

  const words = displayText.split(" ");
  return (
    <Tag ref={ref} aria-label={text} className={className}>
      {words.map((word, idx) => {
        const isAccent = highlightWord && word.toLowerCase().includes(highlightWord.toLowerCase());
        return (
          <span
            key={idx}
            aria-hidden="true"
            className={["mr-[0.24em] inline-block", isAccent ? highlightClass : ""].join(" ")}
          >
            {word}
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
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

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
