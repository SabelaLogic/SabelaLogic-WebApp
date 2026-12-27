"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// One shared scroll source drives every weighted-motion element on the page,
// so lines, blocks and type move in step. The loop only runs while the page
// is moving or elements are still settling, and only touches elements that
// are on screen. All movement is transform-only.

const GLIDE = 0.16; // ease-out follow for velocity (inertia)
const SETTLE = 0.12; // ease-out return for scrubbed offsets

type Kind = "glide" | "scrub" | "parallax" | "mirror" | "stagger" | "kinetic" | "drift";

interface Item {
  el: HTMLElement;
  kind: Kind;
  i: number;
  side: number;
  depth: number;
  host: HTMLElement;
  top: number; // document offset of host
  height: number;
  visible: boolean;
  cur: number; // current eased value (scrubbed kinds)
  last: string;
}

const clamp = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v);
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

export function WeightedMotion() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const main = document.getElementById("main-content");
    if (!main) return;

    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const amp = coarse ? 1.25 : 1; // slightly stronger response on touch screens

    // Mark headings and intro copy for kinetic / velocity response without
    // changing their markup: attributes only, so React never re-renders them.
    const marked: HTMLElement[] = [];
    const mark = (el: Element | null, kind: Kind) => {
      if (el instanceof HTMLElement && !el.hasAttribute("data-wm")) {
        el.setAttribute("data-wm", kind);
        marked.push(el);
      }
    };
    main.querySelectorAll("section").forEach((section, idx) => {
      const h = section.querySelector("h1, h2");
      mark(h, "kinetic");
      if (h) {
        let n = h.nextElementSibling;
        let hops = 0;
        while (n && n.tagName !== "P" && hops < 3) {
          n = n.nextElementSibling;
          hops++;
        }
        if (n && n.tagName === "P") mark(n, "drift");
      }
    });

    const items: Item[] = [];
    const hosts = new Set<HTMLElement>();
    main.querySelectorAll<HTMLElement>("[data-wm]").forEach((el) => {
      const kind = el.getAttribute("data-wm") as Kind;
      // decorative shapes follow their own band, so their motion plays out
      // while the band itself is on screen (on phones the band is a short strip)
      const host =
        (el.closest(".wm-field") as HTMLElement | null) ||
        (el.closest("section") as HTMLElement | null) ||
        main;
      items.push({
        el,
        kind,
        i: Number(el.getAttribute("data-wm-i") || 0),
        side: Number(el.getAttribute("data-wm-side") || 1),
        depth: Number(el.getAttribute("data-wm-depth") || 1),
        host,
        top: 0,
        height: 1,
        visible: false,
        cur: 0,
        last: "",
      });
      hosts.add(host);
    });
    if (!items.length) return;

    let vh = window.innerHeight;
    const measure = () => {
      vh = window.innerHeight;
      const sy = window.scrollY;
      const rects = new Map<HTMLElement, DOMRect>();
      hosts.forEach((h) => rects.set(h, h.getBoundingClientRect()));
      items.forEach((it) => {
        const r = rects.get(it.host)!;
        it.top = r.top + sy;
        it.height = Math.max(1, r.height);
      });
    };

    const io = new IntersectionObserver(
      (entries) => {
        let changed = false;
        for (const e of entries) {
          for (const it of items) {
            if (it.host === e.target && it.visible !== e.isIntersecting) {
              it.visible = e.isIntersecting;
              changed = true;
            }
          }
        }
        if (changed) {
          measure();
          wake();
        }
      },
      { rootMargin: "15% 0px" },
    );
    hosts.forEach((h) => io.observe(h));

    let lastY = window.scrollY;
    let vel = 0; // smoothed px per frame, signed
    let raf = 0;
    let running = false;
    let lastT = 0;

    const write = (it: Item, t: string) => {
      if (t !== it.last) {
        const [tr, ro, sc] = t ? t.split("|") : ["", "", ""];
        const st = it.el.style;
        st.translate = tr;
        st.rotate = ro;
        st.scale = sc;
        it.last = t;
      }
    };

    const frame = (now: number) => {
      const dt = lastT ? Math.min(3, (now - lastT) / 16.667) : 1;
      lastT = now;
      const y = window.scrollY;
      const dy = y - lastY;
      lastY = y;
      const kG = 1 - Math.pow(1 - GLIDE, dt);
      vel += (dy - vel) * kG;
      if (Math.abs(vel) < 0.02 && dy === 0) vel = 0;
      const vN = clamp(vel / 45, -1, 1); // normalised velocity
      const kS = 1 - Math.pow(1 - SETTLE, dt);

      let moving = vel !== 0 || dy !== 0;

      for (const it of items) {
        if (!it.visible) continue;
        // progress of the host section through the viewport: 0 entering, 1 leaving
        const p = clamp((y + vh - it.top) / (vh + it.height), 0, 1);
        const centred = p * 2 - 1; // -1 .. 1

        switch (it.kind) {
          case "glide": {
            const dir = it.i % 2 === 0 ? 1 : -1;
            const x = vN * (coarse ? 110 : 70) * amp * dir * (1 + it.i * 0.08);
            write(it, `${x.toFixed(2)}px 0`);
            break;
          }
          case "kinetic": {
            const target = vN;
            it.cur += (target - it.cur) * kS * 1.4;
            if (Math.abs(target - it.cur) < 0.002) it.cur = target;
            else moving = true;
            const x = it.cur * (coarse ? 36 : 16) * amp;
            const sk = it.cur * (coarse ? -5.5 : -3.2) * amp;
            write(it, it.cur === 0 ? "" : `${x.toFixed(2)}px 0|${sk.toFixed(2)}deg`);
            break;
          }
          case "drift": {
            const target = vN;
            it.cur += (target - it.cur) * kS;
            if (Math.abs(target - it.cur) < 0.002) it.cur = target;
            else moving = true;
            const yy = it.cur * (coarse ? -18 : -10) * amp;
            const x = it.cur * (coarse ? -14 : -6) * amp;
            write(it, it.cur === 0 ? "" : `${x.toFixed(2)}px ${yy.toFixed(2)}px`);
            break;
          }
          case "scrub": {
            const target = centred;
            it.cur += (target - it.cur) * kS * 1.6;
            if (Math.abs(target - it.cur) < 0.001) it.cur = target;
            else moving = true;
            const dir = it.i % 2 === 0 ? 1 : -1;
            const yy = it.cur * (coarse ? 46 : 120 * amp) * dir;
            write(it, `0 ${yy.toFixed(2)}px`);
            break;
          }
          case "parallax": {
            const target = centred;
            it.cur += (target - it.cur) * kS * 1.6;
            if (Math.abs(target - it.cur) < 0.001) it.cur = target;
            else moving = true;
            const yy = it.cur * -90 * it.depth * amp;
            write(it, `0 ${yy.toFixed(2)}px`);
            break;
          }
          case "mirror": {
            const target = centred;
            it.cur += (target - it.cur) * kS * 1.6;
            if (Math.abs(target - it.cur) < 0.001) it.cur = target;
            else moving = true;
            const d = it.cur * (coarse ? 64 : 110 * amp) * it.side;
            write(it, `${d.toFixed(2)}px ${(d * 0.6).toFixed(2)}px`);
            break;
          }
          case "stagger": {
            // each rail follows the same eased progress, starting a little later
            const local = clamp((p - 0.08 - it.i * 0.035) / 0.55, 0, 1);
            const target = easeOut(local);
            it.cur += (target - it.cur) * kS * 1.6;
            if (Math.abs(target - it.cur) < 0.001) it.cur = target;
            else moving = true;
            const yy = (1 - it.cur) * (coarse ? 26 : 140 * amp) * (coarse ? 1 : it.i % 2 === 0 ? 1 : -1);
            const sx = (coarse ? 0.3 : 0.25) + (coarse ? 0.7 : 0.75) * it.cur;
            write(it, `0 ${yy.toFixed(2)}px||1 ${sx.toFixed(3)}`);
            break;
          }
        }
      }

      if (moving && !document.hidden) {
        raf = requestAnimationFrame(frame);
      } else {
        running = false;
        lastT = 0;
      }
    };

    function wake() {
      if (running || document.hidden) return;
      running = true;
      raf = requestAnimationFrame(frame);
    }

    const onScroll = () => wake();
    const onResize = () => {
      measure();
      wake();
    };
    const onVis = () => {
      if (!document.hidden) {
        lastY = window.scrollY;
        wake();
      }
    };

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    document.addEventListener("visibilitychange", onVis);
    const remeasure = window.setTimeout(onResize, 1500);

    // Spring physics on touch/press for buttons and cards.
    const SPRING = "wm-spring";
    const pressables = "main a, main button, main [role='button']";
    let pressed: HTMLElement | null = null;
    const release = () => {
      if (!pressed) return;
      const el = pressed;
      pressed = null;
      el.classList.remove("wm-pressed");
      window.setTimeout(() => {
        if (!el.classList.contains("wm-pressed")) el.classList.remove(SPRING);
      }, 700);
    };
    const onDown = (e: PointerEvent) => {
      const t = e.target as HTMLElement | null;
      const el = t?.closest(pressables) as HTMLElement | null;
      if (!el) return;
      pressed = el;
      el.classList.add(SPRING, "wm-pressed");
    };
    document.addEventListener("pointerdown", onDown, { passive: true });
    document.addEventListener("pointerup", release, { passive: true });
    document.addEventListener("pointercancel", release, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(remeasure);
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVis);
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("pointerup", release);
      document.removeEventListener("pointercancel", release);
      items.forEach((it) => {
        it.el.style.translate = "";
        it.el.style.rotate = "";
        it.el.style.scale = "";
      });
      marked.forEach((el) => el.removeAttribute("data-wm"));
    };
  }, [pathname]);

  return null;
}
