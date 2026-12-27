"use client";

import { useEffect, useRef } from "react";

type EventKind =
  | "shootingStar"
  | "birdSwarm"
  | "selfDrawingLine"
  | "waterRipples"
  | "constellation"
  | "inkBloom"
  | "fireflyDrift"
  | "seismicHorizon"
  | "origamiGlider"
  | "sonarArc"
  | "petalSpiral"
  | "morseBeacon";

const ALL_EVENTS: EventKind[] = [
  "shootingStar",
  "birdSwarm",
  "selfDrawingLine",
  "waterRipples",
  "constellation",
  "inkBloom",
  "fireflyDrift",
  "seismicHorizon",
  "origamiGlider",
  "sonarArc",
  "petalSpiral",
  "morseBeacon",
];

function isChalkAt(y: number): boolean {
  const x = Math.min(window.innerWidth * 0.5, window.innerWidth - 20);
  const els = document.elementsFromPoint(x, Math.max(8, Math.min(y, window.innerHeight - 8)));
  for (const el of els) {
    if (el instanceof HTMLElement && el.closest(".sl-texture-chalk")) return true;
  }
  return false;
}

export function AmbientEventsLayer() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let timerId = 0;
    let scrollPauseTimer = 0;
    let active = false;
    let lastKind: EventKind | null = null;
    let destroyed = false;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.floor(window.innerWidth * dpr));
      canvas.height = Math.max(1, Math.floor(window.innerHeight * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const pickDeadSpace = (w: number, h: number) => {
      const band = Math.floor(Math.random() * 4);
      if (band === 0) return { x: w * (0.68 + Math.random() * 0.24), y: h * (0.12 + Math.random() * 0.28) };
      if (band === 1) return { x: w * (0.06 + Math.random() * 0.22), y: h * (0.62 + Math.random() * 0.26) };
      if (band === 2) return { x: w * (0.72 + Math.random() * 0.22), y: h * (0.62 + Math.random() * 0.24) };
      return { x: w * (0.12 + Math.random() * 0.76), y: h * (0.08 + Math.random() * 0.14) };
    };

    const scheduleNext = (afterScrollPause: boolean) => {
      window.clearTimeout(timerId);
      if (destroyed) return;
      const delay = afterScrollPause
        ? 2400 + Math.random() * 2600
        : 6500 + Math.random() * 7500;
      timerId = window.setTimeout(runEvent, delay);
    };

    const runEvent = () => {
      if (destroyed || active || document.hidden) return;
      active = true;

      const w = window.innerWidth;
      const h = window.innerHeight;
      const mobile = w < 640;
      const alphaScale = mobile ? 0.55 : 0.85;

      const candidates = ALL_EVENTS.filter((k) => k !== lastKind);
      const kind = candidates[Math.floor(Math.random() * candidates.length)];
      lastKind = kind;

      const origin = pickDeadSpace(w, h);
      const chalk = isChalkAt(origin.y);

      const primary = chalk ? "154, 71, 31" : "242, 169, 59";
      const accent = chalk ? "15, 118, 110" : "224, 74, 58";
      const soft = chalk ? "17, 16, 14" : "242, 239, 233";

      const duration =
        kind === "shootingStar"
          ? 1750
          : kind === "birdSwarm"
            ? 4200
            : kind === "morseBeacon"
              ? 3600
              : 2800 + Math.random() * 1400;

      const birds = Array.from({ length: mobile ? 14 : 26 }, (_, i) => ({
        ox: (Math.random() - 0.5) * 90,
        oy: (Math.random() - 0.5) * 48,
        phase: i * 0.42 + Math.random() * 2,
        size: 1.5 + Math.random() * 1.4,
      }));
      const fromLeft = Math.random() > 0.5;
      const starStartY = h * (0.08 + (origin.y / h) * 0.25);

      const stars = Array.from({ length: mobile ? 5 : 7 }, () => ({
        x: origin.x + (Math.random() - 0.5) * (mobile ? 110 : 190),
        y: origin.y + (Math.random() - 0.5) * (mobile ? 80 : 130),
        r: 1.2 + Math.random() * 1.5,
      }));

      const linePts = [
        { x: origin.x - 90, y: origin.y },
        { x: origin.x - 20, y: origin.y },
        { x: origin.x + 12, y: origin.y - 34 },
        { x: origin.x + 88, y: origin.y - 34 },
        { x: origin.x + 114, y: origin.y - 8 },
      ];

      const fireflies = Array.from({ length: mobile ? 3 : 5 }, (_, i) => ({
        cx: origin.x + (Math.random() - 0.5) * 140,
        cy: origin.y + (Math.random() - 0.5) * 90,
        rx: 22 + Math.random() * 24,
        ry: 14 + Math.random() * 18,
        phase: i * 1.3,
      }));

      const petals = Array.from({ length: 3 }, (_, i) => ({
        x: origin.x + (i - 1) * 34,
        y: Math.max(20, origin.y - 60 - i * 24),
        phase: i * 1.8,
        amp: 16 + i * 7,
      }));

      const morse = [0.06, 0.14, 0.24, 0.32, 0.44, 0.62, 0.72, 0.8];
      const start = performance.now();

      const frame = (now: number) => {
        if (destroyed || document.hidden) {
          ctx.clearRect(0, 0, w, h);
          active = false;
          scheduleNext(false);
          return;
        }
        const p = Math.min((now - start) / duration, 1);
        const env = Math.sin(p * Math.PI);
        ctx.clearRect(0, 0, w, h);

        if (kind === "shootingStar") {
          const sx = fromLeft ? w * 0.12 : w * 0.88;
          const dx = (fromLeft ? 1 : -1) * w * 0.36;
          const dy = h * 0.22;
          const hx = sx + dx * p;
          const hy = starStartY + dy * p;
          const tx = sx + dx * Math.max(0, p - 0.24);
          const ty = starStartY + dy * Math.max(0, p - 0.24);
          const grad = ctx.createLinearGradient(tx, ty, hx, hy);
          grad.addColorStop(0, `rgba(${primary}, 0)`);
          grad.addColorStop(1, `rgba(${primary}, ${0.72 * env * alphaScale})`);
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(tx, ty);
          ctx.lineTo(hx, hy);
          ctx.stroke();
          ctx.fillStyle = `rgba(${soft}, ${0.85 * env * alphaScale})`;
          ctx.beginPath();
          ctx.arc(hx, hy, 2, 0, Math.PI * 2);
          ctx.fill();
        } else if (kind === "birdSwarm") {
          const baseX = fromLeft ? -80 + (w + 160) * p : w + 80 - (w + 160) * p;
          const baseY = origin.y + Math.sin(p * Math.PI * 2.2) * 52;
          ctx.fillStyle = `rgba(${soft}, ${0.45 * env * alphaScale})`;
          for (const b of birds) {
            const bx = baseX + b.ox + Math.cos(p * 8 + b.phase) * 14;
            const by = baseY + b.oy + Math.sin(p * 11 + b.phase) * 10;
            ctx.beginPath();
            ctx.arc(bx, by, b.size, 0, Math.PI * 2);
            ctx.fill();
          }
        } else if (kind === "selfDrawingLine") {
          const head = Math.min(1, p * 1.45);
          const tail = Math.max(0, (p - 0.35) * 1.55);
          ctx.strokeStyle = `rgba(${accent}, ${0.48 * env * alphaScale})`;
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          const segs = linePts.length - 1;
          for (let s = 0; s < segs; s++) {
            const t0 = s / segs;
            const t1 = (s + 1) / segs;
            const a = Math.max(0, Math.min(1, (tail - t0) / (t1 - t0)));
            const b = Math.max(0, Math.min(1, (head - t0) / (t1 - t0)));
            if (b > a) {
              const p0 = linePts[s];
              const p1 = linePts[s + 1];
              ctx.moveTo(p0.x + (p1.x - p0.x) * a, p0.y + (p1.y - p0.y) * a);
              ctx.lineTo(p0.x + (p1.x - p0.x) * b, p0.y + (p1.y - p0.y) * b);
            }
          }
          ctx.stroke();
        } else if (kind === "waterRipples") {
          for (let i = 0; i < 3; i++) {
            const rp = Math.max(0, Math.min(1, p * 1.35 - i * 0.18));
            if (rp <= 0 || rp >= 1) continue;
            const radius = 8 + rp * (mobile ? 56 : 84);
            ctx.strokeStyle = `rgba(${primary}, ${(1 - rp) * 0.42 * alphaScale})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.arc(origin.x, origin.y, radius, 0, Math.PI * 2);
            ctx.stroke();
          }
        } else if (kind === "constellation") {
          ctx.strokeStyle = `rgba(${primary}, ${0.26 * env * alphaScale})`;
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          for (let i = 0; i < stars.length; i++) {
            for (let j = i + 1; j < stars.length; j++) {
              if (Math.hypot(stars[i].x - stars[j].x, stars[i].y - stars[j].y) < 115) {
                ctx.moveTo(stars[i].x, stars[i].y);
                ctx.lineTo(stars[j].x, stars[j].y);
              }
            }
          }
          ctx.stroke();
          ctx.fillStyle = `rgba(${soft}, ${0.65 * env * alphaScale})`;
          for (const st of stars) {
            ctx.beginPath();
            ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
            ctx.fill();
          }
        } else if (kind === "inkBloom") {
          const r = 36 + p * (mobile ? 85 : 135);
          const bx = origin.x + Math.sin(p * 3) * 18;
          const by = origin.y + Math.cos(p * 2.4) * 14;
          const g = ctx.createRadialGradient(bx, by, 0, bx, by, r);
          g.addColorStop(0, `rgba(${accent}, ${0.16 * env * alphaScale})`);
          g.addColorStop(0.55, `rgba(${primary}, ${0.08 * env * alphaScale})`);
          g.addColorStop(1, "rgba(0,0,0,0)");
          ctx.fillStyle = g;
          ctx.fillRect(bx - r, by - r, r * 2, r * 2);
        } else if (kind === "fireflyDrift") {
          for (const f of fireflies) {
            const fx = f.cx + Math.sin(p * Math.PI * 2 + f.phase) * f.rx;
            const fy = f.cy + Math.sin((p * Math.PI * 2 + f.phase) * 2) * f.ry * 0.5;
            const blink = 0.35 + 0.65 * Math.abs(Math.sin(p * 9 + f.phase));
            ctx.fillStyle = `rgba(${primary}, ${0.68 * env * blink * alphaScale})`;
            ctx.beginPath();
            ctx.arc(fx, fy, 2, 0, Math.PI * 2);
            ctx.fill();
          }
        } else if (kind === "seismicHorizon") {
          const y0 = origin.y;
          const span = mobile ? 140 : 240;
          const x0 = Math.max(24, Math.min(w - span - 24, origin.x - span / 2));
          ctx.strokeStyle = `rgba(${accent}, ${0.44 * env * alphaScale})`;
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          for (let i = 0; i <= 40; i++) {
            const t = i / 40;
            const d = Math.abs(t - p);
            const spike = d < 0.12 ? Math.sin(((t - p) / 0.12) * Math.PI * 2) * (1 - d / 0.12) * 18 : 0;
            const px = x0 + t * span;
            const py = y0 + spike;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.stroke();
        } else if (kind === "origamiGlider") {
          const gx = fromLeft ? -30 + (w + 60) * p : w + 30 - (w + 60) * p;
          const gy = origin.y - Math.sin(p * Math.PI) * 46;
          const ang = (fromLeft ? 0 : Math.PI) + Math.cos(p * Math.PI) * (fromLeft ? -0.18 : 0.18);
          ctx.save();
          ctx.translate(gx, gy);
          ctx.rotate(ang);
          ctx.strokeStyle = `rgba(${soft}, ${0.48 * env * alphaScale})`;
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          ctx.moveTo(14, 0);
          ctx.lineTo(-10, -8);
          ctx.lineTo(-4, 0);
          ctx.lineTo(-10, 8);
          ctx.closePath();
          ctx.stroke();
          ctx.restore();
        } else if (kind === "sonarArc") {
          const radius = mobile ? 44 : 68;
          const sweep = p * Math.PI * 0.65;
          ctx.strokeStyle = `rgba(${primary}, ${0.4 * env * alphaScale})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(origin.x, origin.y, radius, -Math.PI * 0.5, -Math.PI * 0.5 + sweep);
          ctx.stroke();
          const ex = origin.x + Math.cos(-Math.PI * 0.5 + sweep) * radius;
          const ey = origin.y + Math.sin(-Math.PI * 0.5 + sweep) * radius;
          ctx.beginPath();
          ctx.moveTo(origin.x, origin.y);
          ctx.lineTo(ex, ey);
          ctx.stroke();
        } else if (kind === "petalSpiral") {
          ctx.strokeStyle = `rgba(${primary}, ${0.45 * env * alphaScale})`;
          ctx.lineWidth = 1.1;
          for (const pt of petals) {
            const px = pt.x + Math.sin(p * Math.PI * 3 + pt.phase) * pt.amp;
            const py = pt.y + p * 140;
            ctx.save();
            ctx.translate(px, py);
            ctx.rotate(p * 4 + pt.phase);
            ctx.beginPath();
            ctx.ellipse(0, 0, 5, 2.2, 0, 0, Math.PI * 2);
            ctx.stroke();
            ctx.restore();
          }
        } else if (kind === "morseBeacon") {
          let lit = false;
          for (let i = 0; i < morse.length; i += 2) {
            if (p >= morse[i] && p <= morse[i + 1]) lit = true;
          }
          if (lit) {
            const g = ctx.createRadialGradient(origin.x, origin.y, 0, origin.x, origin.y, 18);
            g.addColorStop(0, `rgba(${primary}, ${0.75 * alphaScale})`);
            g.addColorStop(1, "rgba(0,0,0,0)");
            ctx.fillStyle = g;
            ctx.fillRect(origin.x - 18, origin.y - 18, 36, 36);
            ctx.fillStyle = `rgba(${soft}, ${0.9 * alphaScale})`;
            ctx.beginPath();
            ctx.arc(origin.x, origin.y, 2, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        if (p < 1) {
          rafId = requestAnimationFrame(frame);
        } else {
          ctx.clearRect(0, 0, w, h);
          active = false;
          scheduleNext(false);
        }
      };

      rafId = requestAnimationFrame(frame);
    };

    const onScroll = () => {
      window.clearTimeout(scrollPauseTimer);
      if (active) return;
      scrollPauseTimer = window.setTimeout(() => {
        if (!active && !document.hidden && Math.random() < 0.65) {
          runEvent();
        }
      }, 2400);
    };

    const onVisibility = () => {
      if (document.hidden) {
        cancelAnimationFrame(rafId);
        window.clearTimeout(timerId);
        active = false;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      } else {
        scheduleNext(false);
      }
    };

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);

    timerId = window.setTimeout(runEvent, 3200 + Math.random() * 2300);

    return () => {
      destroyed = true;
      cancelAnimationFrame(rafId);
      window.clearTimeout(timerId);
      window.clearTimeout(scrollPauseTimer);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1] h-full w-full"
    />
  );
}
