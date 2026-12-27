"use client";

import { useEffect, useRef } from "react";

function useReducedMotionFlag(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
}

/* ============================================================================
   1. LUSION-INSPIRED: Dense glowing red particles + flowing light trails
      reacting in real time to pointer/touch, behind a bold full-width headline.
   ============================================================================ */
interface LuminousParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  hue: "red" | "ember" | "gold";
  phase: number;
}

interface RibbonPoint {
  x: number;
  y: number;
  vx: number;
  vy: number;
}

export function LuminousTrailCanvas({ density = "normal" }: { density?: "normal" | "dense" }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = useReducedMotionFlag();
    let w = 0;
    let h = 0;
    let dpr = 1;
    let raf = 0;
    let visible = true;

    const pointer = { x: 0, y: 0, active: false, vx: 0, vy: 0 };
    const pointerTrail: { x: number; y: number; life: number }[] = [];

    const isMobile = () => window.innerWidth < 768;

    const particles: LuminousParticle[] = [];
    const ribbons: RibbonPoint[][] = [];
    const RIBBON_COUNT = 5;
    const RIBBON_SEGMENTS = 26;

    const initEntities = () => {
      particles.length = 0;
      const mobile = isMobile();
      const baseCount = density === "dense" ? (mobile ? 85 : 190) : mobile ? 65 : 145;
      for (let i = 0; i < baseCount; i++) {
        const r = Math.random();
        particles.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.9,
          vy: (Math.random() - 0.5) * 0.7,
          radius: 1.4 + Math.random() * 3.1,
          alpha: 0.45 + Math.random() * 0.55,
          hue: r < 0.68 ? "red" : r < 0.88 ? "ember" : "gold",
          phase: Math.random() * Math.PI * 2,
        });
      }

      ribbons.length = 0;
      for (let r = 0; r < RIBBON_COUNT; r++) {
        const pts: RibbonPoint[] = [];
        const baseY = h * (0.2 + (r / (RIBBON_COUNT - 1)) * 0.6);
        for (let s = 0; s < RIBBON_SEGMENTS; s++) {
          pts.push({
            x: (s / (RIBBON_SEGMENTS - 1)) * w,
            y: baseY,
            vx: 0,
            vy: 0,
          });
        }
        ribbons.push(pts);
      }
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = Math.max(1, rect.width);
      h = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, isMobile() ? 1.25 : 1.5);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (particles.length === 0) {
        initEntities();
      }
    };

    resize();

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const nx = e.clientX - rect.left;
      const ny = e.clientY - rect.top;
      if (nx >= 0 && nx <= w && ny >= 0 && ny <= h) {
        pointer.vx = (nx - pointer.x) * 0.45;
        pointer.vy = (ny - pointer.y) * 0.45;
        pointer.x = nx;
        pointer.y = ny;
        pointer.active = true;
        pointerTrail.push({ x: nx, y: ny, life: 1 });
        if (pointerTrail.length > 36) pointerTrail.shift();
      } else {
        pointer.active = false;
      }
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave, { passive: true });
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
      },
      { rootMargin: "120px" }
    );
    io.observe(canvas);

    let time = 1.8;

    const renderFrame = (dt: number) => {
      time += dt;

      // Deep obsidian fade with subtle crimson warmth
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = "rgba(8, 7, 10, 0.34)";
      ctx.fillRect(0, 0, w, h);

      // Ambient crimson radial backdrop glow
      const ax = pointer.active ? pointer.x : w * (0.5 + Math.cos(time * 0.45) * 0.24);
      const ay = pointer.active ? pointer.y : h * (0.46 + Math.sin(time * 0.62) * 0.16);
      const bgGlow = ctx.createRadialGradient(ax, ay, 10, ax, ay, Math.max(w, h) * 0.52);
      bgGlow.addColorStop(0, "rgba(235, 58, 42, 0.28)");
      bgGlow.addColorStop(0.42, "rgba(180, 32, 26, 0.11)");
      bgGlow.addColorStop(1, "rgba(8, 7, 10, 0)");
      ctx.fillStyle = bgGlow;
      ctx.fillRect(0, 0, w, h);

      ctx.globalCompositeOperation = "lighter";

      // Secondary autonomous attractor
      const bx = w * (0.5 - Math.cos(time * 0.36) * 0.3);
      const by = h * (0.52 - Math.sin(time * 0.51) * 0.2);

      // 1) Flowing silk-like red light ribbons
      for (let r = 0; r < ribbons.length; r++) {
        const pts = ribbons[r];
        const baseY = h * (0.18 + (r / Math.max(1, ribbons.length - 1)) * 0.64);
        const freq = 0.0042 + r * 0.0007;
        const amp = h * (0.09 + (r % 3) * 0.035);

        for (let s = 0; s < pts.length; s++) {
          const pt = pts[s];
          const targetX = (s / (pts.length - 1)) * (w + 60) - 30;
          let targetY =
            baseY +
            Math.sin(targetX * freq + time * (1.05 + r * 0.15) + r * 1.3) * amp +
            Math.cos(targetX * freq * 0.55 - time * 0.8 + r) * (amp * 0.45);

          // Attract toward pointer or orbital energy core
          const dx = ax - pt.x;
          const dy = ay - pt.y;
          const dist = Math.hypot(dx, dy) || 1;
          if (dist < 240) {
            const pull = (1 - dist / 240) * (pointer.active ? 75 : 44);
            targetY += (dy / dist) * pull;
          }

          pt.x += (targetX - pt.x) * 0.22;
          pt.y += (targetY - pt.y) * 0.16;
        }

        // Outer red bloom stroke
        const grad = ctx.createLinearGradient(0, baseY - amp, w, baseY + amp);
        grad.addColorStop(0, "rgba(224, 52, 40, 0.05)");
        grad.addColorStop(0.22, r % 2 === 0 ? "rgba(255, 62, 46, 0.42)" : "rgba(242, 138, 52, 0.34)");
        grad.addColorStop(0.55, "rgba(255, 82, 58, 0.55)");
        grad.addColorStop(0.82, "rgba(224, 52, 40, 0.35)");
        grad.addColorStop(1, "rgba(224, 52, 40, 0.04)");

        ctx.beginPath();
        ctx.moveTo(pts[0].x, pts[0].y);
        for (let s = 1; s < pts.length - 1; s++) {
          const xc = (pts[s].x + pts[s + 1].x) * 0.5;
          const yc = (pts[s].y + pts[s + 1].y) * 0.5;
          ctx.quadraticCurveTo(pts[s].x, pts[s].y, xc, yc);
        }
        ctx.strokeStyle = grad;
        ctx.lineWidth = 7 + (r % 2) * 3;
        ctx.stroke();

        // Crisp hot luminous core filament
        ctx.strokeStyle = r % 2 === 0 ? "rgba(255, 195, 175, 0.55)" : "rgba(255, 155, 110, 0.45)";
        ctx.lineWidth = 1.4;
        ctx.stroke();
      }

      // 2) Pointer / active comet trail
      if (pointerTrail.length > 1) {
        for (let i = 1; i < pointerTrail.length; i++) {
          const p0 = pointerTrail[i - 1];
          const p1 = pointerTrail[i];
          p1.life *= 0.92;
          if (p1.life > 0.05) {
            ctx.beginPath();
            ctx.moveTo(p0.x, p0.y);
            ctx.lineTo(p1.x, p1.y);
            ctx.strokeStyle = `rgba(255, 88, 62, ${p1.life * 0.7})`;
            ctx.lineWidth = p1.life * 10;
            ctx.lineCap = "round";
            ctx.stroke();
          }
        }
      }

      // 3) Dense glowing red & ember particles with flowing comet tails
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const prevX = p.x;
        const prevY = p.y;

        // Swirl flow field
        const angle =
          Math.sin(p.x * 0.004 + time * 0.7 + p.phase) * 1.4 +
          Math.cos(p.y * 0.005 - time * 0.5) * 1.1;
        p.vx += Math.cos(angle) * 0.065;
        p.vy += Math.sin(angle) * 0.055;

        // Pull / vortex around active attractor
        const dx1 = ax - p.x;
        const dy1 = ay - p.y;
        const d1 = Math.hypot(dx1, dy1) || 1;
        if (d1 < 260) {
          const f = (1 - d1 / 260) * (pointer.active ? 0.42 : 0.2);
          p.vx += (dx1 / d1) * f - (dy1 / d1) * f * 0.55;
          p.vy += (dy1 / d1) * f + (dx1 / d1) * f * 0.55;
        }

        const dx2 = bx - p.x;
        const dy2 = by - p.y;
        const d2 = Math.hypot(dx2, dy2) || 1;
        if (d2 < 200) {
          const f = (1 - d2 / 200) * 0.14;
          p.vx += (dx2 / d2) * f + (dy2 / d2) * f * 0.4;
          p.vy += (dy2 / d2) * f - (dx2 / d2) * f * 0.4;
        }

        p.vx *= 0.94;
        p.vy *= 0.94;
        p.x += p.vx * 1.65;
        p.y += p.vy * 1.65;

        if (p.x < -20) p.x = w + 20;
        if (p.x > w + 20) p.x = -20;
        if (p.y < -20) p.y = h + 20;
        if (p.y > h + 20) p.y = -20;

        const speed = Math.hypot(p.vx, p.vy);
        const pulse = 0.72 + 0.28 * Math.sin(time * 2.4 + p.phase);
        const a = Math.min(1, p.alpha * pulse);

        const coreColor =
          p.hue === "red"
            ? `rgba(255, 78, 56, ${a})`
            : p.hue === "ember"
              ? `rgba(255, 132, 74, ${a})`
              : `rgba(248, 190, 96, ${a * 0.9})`;

        const haloColor =
          p.hue === "red"
            ? `rgba(230, 42, 32, ${a * 0.34})`
            : p.hue === "ember"
              ? `rgba(240, 92, 42, ${a * 0.28})`
              : `rgba(242, 169, 59, ${a * 0.24})`;

        // Motion trail streak
        if (speed > 0.35 && Math.hypot(p.x - prevX, p.y - prevY) < 40) {
          ctx.beginPath();
          ctx.moveTo(prevX - p.vx * 3.2, prevY - p.vy * 3.2);
          ctx.lineTo(p.x, p.y);
          ctx.strokeStyle = coreColor;
          ctx.lineWidth = Math.max(1, p.radius * 0.75);
          ctx.lineCap = "round";
          ctx.stroke();
        }

        // Soft glowing bloom halo
        const haloR = p.radius * 5.2;
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, haloR);
        g.addColorStop(0, coreColor);
        g.addColorStop(0.35, haloColor);
        g.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(p.x, p.y, haloR, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    // Pre-warm several frames so initial screenshot is immediately rich and luminous
    ctx.fillStyle = "#08070a";
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 16; i++) renderFrame(0.05);

    if (reduced) {
      return () => {
        window.removeEventListener("pointermove", onPointerMove);
        window.removeEventListener("pointerleave", onPointerLeave);
        ro.disconnect();
        io.disconnect();
      };
    }

    let last = performance.now();
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (!visible) {
        last = now;
        return;
      }
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      renderFrame(dt);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
      ro.disconnect();
      io.disconnect();
    };
  }, [density]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}

/* ============================================================================
   2. ACTIVE THEORY-INSPIRED: Dark cinematic 3D-layered forest with a clearly
      visible moving volumetric blue light, god-rays, fog, and glowing motes.
   ============================================================================ */
interface ForestTree {
  xFrac: number;
  width: number;
  layer: 0 | 1 | 2;
  lean: number;
  branches: { yFrac: number; dir: number; len: number; angle: number }[];
}

interface ForestMote {
  x: number;
  y: number;
  r: number;
  vy: number;
  vx: number;
  phase: number;
}

export function NocturneForestCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = useReducedMotionFlag();
    let w = 0;
    let h = 0;
    let dpr = 1;
    let raf = 0;
    let visible = true;
    const pointer = { x: 0.62, y: 0.28, active: false };

    const isMobile = () => window.innerWidth < 768;

    // Deterministic cinematic forest silhouettes across 3 depth layers
    const trees: ForestTree[] = [];
    let seed = 1337;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    const layerCounts: [number, number, number] = [16, 11, 6];
    for (let layer = 0 as 0 | 1 | 2; layer <= 2; layer = (layer + 1) as 0 | 1 | 2) {
      const count = layerCounts[layer];
      for (let i = 0; i < count; i++) {
        let xFrac = (i + 0.15 + rand() * 0.7) / count;
        // Keep foreground trees framing the edges so the central moving blue light shines through
        if (layer === 2 && xFrac > 0.28 && xFrac < 0.72) {
          xFrac = xFrac < 0.5 ? xFrac * 0.55 : 0.72 + (xFrac - 0.5) * 0.55;
        }
        const width = layer === 0 ? 12 + rand() * 14 : layer === 1 ? 26 + rand() * 24 : 52 + rand() * 38;
        const branches = [];
        const bCount = 3 + Math.floor(rand() * 4);
        for (let b = 0; b < bCount; b++) {
          branches.push({
            yFrac: 0.12 + rand() * 0.52,
            dir: rand() > 0.5 ? 1 : -1,
            len: (layer === 0 ? 40 : layer === 1 ? 85 : 135) * (0.65 + rand() * 0.6),
            angle: -0.25 - rand() * 0.45,
          });
        }
        trees.push({
          xFrac,
          width,
          layer,
          lean: (rand() - 0.5) * 28,
          branches,
        });
      }
    }

    const motes: ForestMote[] = [];
    const initMotes = () => {
      motes.length = 0;
      const count = isMobile() ? 38 : 85;
      for (let i = 0; i < count; i++) {
        motes.push({
          x: Math.random() * w,
          y: Math.random() * h,
          r: 1.1 + Math.random() * 2.4,
          vy: -0.15 - Math.random() * 0.35,
          vx: (Math.random() - 0.5) * 0.35,
          phase: Math.random() * Math.PI * 2,
        });
      }
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = Math.max(1, rect.width);
      h = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, isMobile() ? 1.25 : 1.5);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (motes.length === 0) initMotes();
    };
    resize();

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (e.clientY >= rect.top && e.clientY <= rect.bottom) {
        pointer.x = Math.max(0.12, Math.min(0.88, (e.clientX - rect.left) / Math.max(1, rect.width)));
        pointer.y = Math.max(0.12, Math.min(0.55, (e.clientY - rect.top) / Math.max(1, rect.height)));
        pointer.active = true;
      }
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
      },
      { rootMargin: "150px" }
    );
    io.observe(canvas);

    let time = 0.8;

    const drawTreeLayer = (layerIdx: 0 | 1 | 2, lightX: number, lightY: number) => {
      const phone = w < 768;
      // Phone trunks are scaled down so the narrow screen keeps an open clearing
      const treeScale = phone ? 0.46 : 1;
      const baseColor = phone
        ? layerIdx === 0 ? "#0c1d36" : layerIdx === 1 ? "#081426" : "#050b16"
        : layerIdx === 0 ? "#091526" : layerIdx === 1 ? "#060e19" : "#04070d";
      const rimAlpha = (layerIdx === 0 ? 0.42 : layerIdx === 1 ? 0.58 : 0.72) * (phone ? 1.35 : 1);

      for (const t of trees) {
        if (t.layer !== layerIdx) continue;
        const parallaxX = (lightX / w - 0.5) * (layerIdx === 0 ? -12 : layerIdx === 1 ? 14 : 30);
        const x = t.xFrac * w + parallaxX;
        const topX = x + t.lean;
        const halfW = t.width * 0.5 * treeScale;

        // Trunk polygon
        ctx.beginPath();
        ctx.moveTo(x - halfW * 1.35, h + 10);
        ctx.lineTo(topX - halfW * 0.55, -20);
        ctx.lineTo(topX + halfW * 0.55, -20);
        ctx.lineTo(x + halfW * 1.35, h + 10);
        ctx.closePath();
        ctx.fillStyle = baseColor;
        ctx.fill();

        // Blue rim-light along the edge facing the moving blue light
        const distToLight = Math.abs(x - lightX);
        const rimStrength = Math.max(0.08, 1 - distToLight / (w * 0.65)) * rimAlpha;
        const faceRight = lightX > x;
        ctx.beginPath();
        if (faceRight) {
          ctx.moveTo(topX + halfW * 0.55, -10);
          ctx.lineTo(x + halfW * 1.35, h + 10);
        } else {
          ctx.moveTo(topX - halfW * 0.55, -10);
          ctx.lineTo(x - halfW * 1.35, h + 10);
        }
        ctx.strokeStyle = `rgba(96, 205, 255, ${rimStrength})`;
        ctx.lineWidth = (layerIdx === 2 ? 2.6 : 1.5) * (phone ? 1.2 : 1);
        ctx.stroke();

        // Branches & canopy foliage
        for (const b of t.branches) {
          const by = b.yFrac * h;
          const bx = x + (topX - x) * (1 - b.yFrac);
          const ex = bx + Math.cos(b.angle) * b.len * b.dir * treeScale;
          const ey = by + Math.sin(b.angle) * b.len * treeScale;
          ctx.beginPath();
          ctx.moveTo(bx, by);
          ctx.lineTo(ex, ey);
          ctx.strokeStyle = baseColor;
          ctx.lineWidth = Math.max(2.5, t.width * 0.2 * treeScale);
          ctx.lineCap = "round";
          ctx.stroke();

          // Subtle canopy cluster silhouette
          ctx.beginPath();
          ctx.ellipse(ex, ey, b.len * 0.52 * treeScale, b.len * 0.22 * treeScale, b.angle * b.dir * 0.5, 0, Math.PI * 2);
          ctx.fillStyle = baseColor;
          ctx.fill();
        }
      }
    };

    const render = (dt: number) => {
      time += dt;

      // Deep nocturnal midnight-blue sky
      const sky = ctx.createLinearGradient(0, 0, 0, h);
      sky.addColorStop(0, "#050b16");
      sky.addColorStop(0.45, "#08182e");
      sky.addColorStop(0.82, "#061120");
      sky.addColorStop(1, "#04070d");
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, w, h);

      // Moving blue light positioned clearly in the open upper forest clearing
      const stageH = Math.min(h, 680);
      const autoX = 0.56 + Math.sin(time * 0.42) * 0.24;
      const autoY = 0.34 + Math.cos(time * 0.55) * 0.09;
      const lx = w * (pointer.active ? autoX * 0.55 + pointer.x * 0.45 : autoX);
      const ly = stageH * (pointer.active ? autoY * 0.65 + Math.min(0.6, pointer.y) * 0.35 : autoY);

      // Vivid cinematic blue light orb & halo behind the forest silhouettes
      const phoneView = w < 768;
      const orbRadius = phoneView ? Math.max(w * 0.95, 340) : Math.max(w * 0.46, 520);
      const orbGlow = ctx.createRadialGradient(lx, ly, 8, lx, ly, orbRadius);
      orbGlow.addColorStop(0, "rgba(225, 248, 255, 1)");
      orbGlow.addColorStop(0.08, "rgba(110, 218, 255, 0.92)");
      orbGlow.addColorStop(0.24, phoneView ? "rgba(48, 178, 255, 0.82)" : "rgba(38, 168, 248, 0.55)");
      orbGlow.addColorStop(0.52, phoneView ? "rgba(20, 120, 220, 0.42)" : "rgba(14, 102, 198, 0.22)");
      orbGlow.addColorStop(1, "rgba(4, 7, 13, 0)");
      ctx.fillStyle = orbGlow;
      ctx.fillRect(0, 0, w, h);

      // Back tree layer (layer 0)
      drawTreeLayer(0, lx, ly);

      // Volumetric blue god-rays cutting diagonally through the canopy
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      const rayAngles = [-0.62, -0.38, -0.16, 0.05, 0.26, 0.48, 0.68];
      for (let i = 0; i < rayAngles.length; i++) {
        const ang = rayAngles[i] + Math.sin(time * 0.45 + i * 1.1) * 0.04;
        const spread = 0.075 + (i % 2) * 0.04;
        const rayLen = Math.min(h, 1150);
        const x1 = lx + Math.sin(ang - spread) * rayLen;
        const y1 = ly + Math.cos(ang - spread) * rayLen;
        const x2 = lx + Math.sin(ang + spread) * rayLen;
        const y2 = ly + Math.cos(ang + spread) * rayLen;

        const rg = ctx.createLinearGradient(lx, ly, (x1 + x2) * 0.5, (y1 + y2) * 0.5);
        rg.addColorStop(0, phoneView ? "rgba(180, 240, 255, 0.7)" : "rgba(160, 234, 255, 0.42)");
        rg.addColorStop(0.36, phoneView ? "rgba(70, 196, 255, 0.42)" : "rgba(56, 189, 248, 0.22)");
        rg.addColorStop(1, "rgba(14, 116, 200, 0)");

        ctx.beginPath();
        ctx.moveTo(lx, ly);
        ctx.lineTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.closePath();
        ctx.fillStyle = rg;
        ctx.fill();
      }
      ctx.restore();

      // Midground tree layer (layer 1)
      drawTreeLayer(1, lx, ly);

      // Drifting backlit blue forest mist bands
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      for (let m = 0; m < 2; m++) {
        const mx = w * (0.5 + Math.sin(time * (0.18 + m * 0.09) + m * 2) * 0.22);
        const my = h * (0.58 + m * 0.22);
        const mg = ctx.createRadialGradient(mx, my, 20, mx, my, w * 0.55);
        mg.addColorStop(0, "rgba(56, 189, 248, 0.18)");
        mg.addColorStop(0.5, "rgba(14, 116, 204, 0.08)");
        mg.addColorStop(1, "rgba(4, 7, 13, 0)");
        ctx.fillStyle = mg;
        ctx.fillRect(0, 0, w, h);
      }

      // Luminous blue dust motes drifting in the light beam
      for (const m of motes) {
        m.x += m.vx + Math.sin(time * 0.9 + m.phase) * 0.2;
        m.y += m.vy;
        if (m.y < -10) {
          m.y = h + 10;
          m.x = Math.random() * w;
        }
        if (m.x < -10) m.x = w + 10;
        if (m.x > w + 10) m.x = -10;

        const d = Math.hypot(m.x - lx, m.y - ly);
        const boost = Math.max(0.25, 1 - d / (w * 0.55));
        const twinkle = 0.55 + 0.45 * Math.sin(time * 2.5 + m.phase);
        const alpha = boost * twinkle * 0.9;

        const mg = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, m.r * 4);
        mg.addColorStop(0, `rgba(190, 242, 255, ${alpha})`);
        mg.addColorStop(0.4, `rgba(56, 189, 248, ${alpha * 0.45})`);
        mg.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = mg;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r * 4, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // Foreground framing dark trees (layer 2)
      drawTreeLayer(2, lx, ly);

      // Subtle vignette at top & bottom for seamless section transitions
      const edgeGrad = ctx.createLinearGradient(0, 0, 0, h);
      edgeGrad.addColorStop(0, "rgba(8, 9, 12, 0.55)");
      edgeGrad.addColorStop(0.14, "rgba(8, 9, 12, 0)");
      edgeGrad.addColorStop(0.86, "rgba(8, 9, 12, 0)");
      edgeGrad.addColorStop(1, "rgba(8, 9, 12, 0.85)");
      ctx.fillStyle = edgeGrad;
      ctx.fillRect(0, 0, w, h);
    };

    render(0);

    if (reduced) {
      return () => {
        window.removeEventListener("pointermove", onPointerMove);
        ro.disconnect();
        io.disconnect();
      };
    }

    let last = performance.now();
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (!visible) {
        last = now;
        return;
      }
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      render(dt);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onPointerMove);
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}

/* ============================================================================
   3. IGLOO INC-INSPIRED: Glowing 3D architectural world you travel through as
      you scroll (sticky viewport stage with glowing portals, monoliths & rails).
   ============================================================================ */
interface WorldStar {
  x: number;
  y: number;
  z: number;
  color: string;
}

export function DepthCorridorCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = useReducedMotionFlag();
    let w = 0;
    let h = 0;
    let dpr = 1;
    let raf = 0;
    let visible = true;
    let smoothProgress = 0.15;

    const isMobile = () => window.innerWidth < 768;

    const stars: WorldStar[] = [];
    const initStars = () => {
      stars.length = 0;
      const count = isMobile() ? 65 : 140;
      const palette = ["#7dd3fc", "#38bdf8", "#f2a93b", "#e04a3a", "#e2e8f0"];
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const rad = 0.35 + Math.random() * 2.2;
        stars.push({
          x: Math.cos(angle) * rad,
          y: Math.sin(angle) * rad * 0.72,
          z: 0.2 + Math.random() * 14,
          color: palette[i % palette.length],
        });
      }
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = Math.max(1, rect.width);
      h = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, isMobile() ? 1.25 : 1.5);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (stars.length === 0) initStars();
    };
    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
      },
      { rootMargin: "200px" }
    );
    io.observe(canvas);

    const getScrollProgress = () => {
      const section = canvas.closest("section");
      if (!section) return 0.25;
      const rect = section.getBoundingClientRect();
      const total = Math.max(1, rect.height - window.innerHeight);
      const raw = -rect.top / total;
      return Math.max(0, Math.min(1, raw));
    };

    let time = 0;

    const project = (x: number, y: number, z: number, cx: number, cy: number, focal: number) => {
      const scale = focal / Math.max(0.18, z);
      return { sx: cx + x * scale, sy: cy + y * scale, scale };
    };

    const render = (dt: number) => {
      time += dt;
      const targetProgress = getScrollProgress();
      smoothProgress += (targetProgress - smoothProgress) * (reduced ? 1 : 0.1);

      const cx = w * 0.5 + Math.sin(smoothProgress * Math.PI * 2 + time * 0.25) * (w * 0.035);
      const cy = h * 0.47 + Math.cos(smoothProgress * Math.PI * 1.5 + time * 0.2) * (h * 0.025);
      const focal = Math.min(w, h) * 0.78;

      // Deep luminous obsidian-ice void
      ctx.globalCompositeOperation = "source-over";
      const bg = ctx.createRadialGradient(cx, cy, 8, cx, cy, Math.max(w, h) * 0.78);
      bg.addColorStop(0, "#102840");
      bg.addColorStop(0.28, "#091626");
      bg.addColorStop(0.65, "#060a12");
      bg.addColorStop(1, "#04060a");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // Luminous central horizon core (Igloo-style radiant focal beacon)
      ctx.globalCompositeOperation = "lighter";
      const coreGlow = ctx.createRadialGradient(cx, cy, 2, cx, cy, Math.min(w, h) * 0.42);
      coreGlow.addColorStop(0, "rgba(186, 238, 255, 0.55)");
      coreGlow.addColorStop(0.22, "rgba(56, 189, 248, 0.28)");
      coreGlow.addColorStop(0.55, "rgba(242, 169, 59, 0.1)");
      coreGlow.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = coreGlow;
      ctx.fillRect(0, 0, w, h);

      // Camera Z travel driven strongly by scroll + gentle ambient drift
      const travelZ = smoothProgress * 12 + time * 0.35;

      // 1) Perspective floor & ceiling glowing guide rails
      const railXs = [-2.2, -1.45, -0.75, 0, 0.75, 1.45, 2.2];
      for (const rx of railXs) {
        const isCenter = rx === 0;
        const pNearFloor = project(rx, 0.92, 0.45, cx, cy, focal);
        const pFarFloor = project(rx, 0.92, 14, cx, cy, focal);
        ctx.beginPath();
        ctx.moveTo(pNearFloor.sx, pNearFloor.sy);
        ctx.lineTo(pFarFloor.sx, pFarFloor.sy);
        ctx.strokeStyle = isCenter ? "rgba(242, 169, 59, 0.35)" : "rgba(56, 189, 248, 0.24)";
        ctx.lineWidth = isCenter ? 1.5 : 1;
        ctx.stroke();

        // Subtle ceiling echo rails
        const pNearCeil = project(rx, -0.95, 0.45, cx, cy, focal);
        const pFarCeil = project(rx, -0.95, 14, cx, cy, focal);
        ctx.beginPath();
        ctx.moveTo(pNearCeil.sx, pNearCeil.sy);
        ctx.lineTo(pFarCeil.sx, pFarCeil.sy);
        ctx.strokeStyle = "rgba(56, 189, 248, 0.12)";
        ctx.lineWidth = 0.9;
        ctx.stroke();
      }

      // 2) Glowing 3D octagonal crystalline portal gates + flanking monoliths
      const RING_COUNT = 15;
      const SPACING = 1.05;
      const maxZ = RING_COUNT * SPACING;

      // Draw far-to-near
      const ringZs: { z: number; idx: number }[] = [];
      for (let i = 0; i < RING_COUNT; i++) {
        let z = ((i * SPACING - (travelZ % maxZ)) + maxZ) % maxZ;
        if (z < 0.3) z += maxZ;
        ringZs.push({ z, idx: i });
      }
      ringZs.sort((a, b) => b.z - a.z);

      for (const { z, idx } of ringZs) {
        const depthFade = Math.max(0, 1 - z / maxZ);
        const nearFade = Math.min(1, (z - 0.3) / 1.1);
        const alpha = depthFade * nearFade;
        if (alpha <= 0.02) continue;

        const isWarm = idx % 3 === 0;
        const isCrimson = idx % 5 === 0;
        const strokeColor = isCrimson
          ? `rgba(224, 74, 58, ${alpha * 0.72})`
          : isWarm
            ? `rgba(242, 169, 59, ${alpha * 0.75})`
            : `rgba(86, 204, 255, ${alpha * 0.82})`;

        const glowColor = isCrimson
          ? `rgba(224, 74, 58, ${alpha * 0.22})`
          : isWarm
            ? `rgba(242, 169, 59, ${alpha * 0.22})`
            : `rgba(56, 189, 248, ${alpha * 0.28})`;

        // Octagonal portal gate vertices in 3D space
        const rx = 1.42;
        const ry = 0.92;
        const cut = 0.42;
        const pts3d: [number, number][] = [
          [-rx + cut, -ry],
          [rx - cut, -ry],
          [rx, -ry + cut],
          [rx, ry - cut],
          [rx - cut, ry],
          [-rx + cut, ry],
          [-rx, ry - cut],
          [-rx, -ry + cut],
        ];

        const projected = pts3d.map(([px, py]) => project(px, py, z, cx, cy, focal));

        // Outer soft bloom
        ctx.beginPath();
        ctx.moveTo(projected[0].sx, projected[0].sy);
        for (let k = 1; k < projected.length; k++) ctx.lineTo(projected[k].sx, projected[k].sy);
        ctx.closePath();
        ctx.strokeStyle = glowColor;
        ctx.lineWidth = Math.max(2, 9 * depthFade);
        ctx.stroke();

        // Crisp luminous portal wireframe
        ctx.strokeStyle = strokeColor;
        ctx.lineWidth = Math.max(0.9, 2.2 * depthFade);
        ctx.stroke();

        // Cross-floor glowing rung
        const fl = project(-2.2, 0.92, z, cx, cy, focal);
        const fr = project(2.2, 0.92, z, cx, cy, focal);
        ctx.beginPath();
        ctx.moveTo(fl.sx, fl.sy);
        ctx.lineTo(fr.sx, fr.sy);
        ctx.strokeStyle = `rgba(56, 189, 248, ${alpha * 0.28})`;
        ctx.lineWidth = 1;
        ctx.stroke();

        // Flanking architectural monolith pillars (left & right of the corridor)
        if (idx % 2 === 0) {
          for (const side of [-1, 1]) {
            const mx = side * 1.78;
            const mw = 0.22;
            const top = project(mx, -0.68, z, cx, cy, focal);
            const bot = project(mx, 0.92, z, cx, cy, focal);
            const topOut = project(mx + side * mw, -0.58, z, cx, cy, focal);
            const botOut = project(mx + side * mw, 0.92, z, cx, cy, focal);

            ctx.beginPath();
            ctx.moveTo(top.sx, top.sy);
            ctx.lineTo(topOut.sx, topOut.sy);
            ctx.lineTo(botOut.sx, botOut.sy);
            ctx.lineTo(bot.sx, bot.sy);
            ctx.closePath();
            ctx.fillStyle = `rgba(16, 42, 68, ${alpha * 0.35})`;
            ctx.fill();
            ctx.strokeStyle = strokeColor;
            ctx.lineWidth = Math.max(0.8, 1.4 * depthFade);
            ctx.stroke();
          }
        }
      }

      // 3) Rushing 3D starfield / luminous dust streaks
      for (const s of stars) {
        let z = ((s.z - (travelZ * 1.35) % 14) + 14) % 14;
        if (z < 0.25) z += 14;
        const p1 = project(s.x, s.y, z, cx, cy, focal);
        const p2 = project(s.x, s.y, z + 0.38, cx, cy, focal);
        const fade = Math.max(0, 1 - z / 14);
        ctx.beginPath();
        ctx.moveTo(p1.sx, p1.sy);
        ctx.lineTo(p2.sx, p2.sy);
        ctx.strokeStyle = s.color;
        ctx.globalAlpha = fade * 0.85;
        ctx.lineWidth = Math.max(1, fade * 2.6);
        ctx.lineCap = "round";
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    };

    render(0);

    if (reduced) {
      return () => {
        ro.disconnect();
        io.disconnect();
      };
    }

    let last = performance.now();
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (!visible) {
        last = now;
        return;
      }
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      render(dt);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none h-full w-full"
    />
  );
}

/* ============================================================================
   4. LACOSTE OUTERWEAR-INSPIRED: Clearly visible graceful drifting feathers
      floating weightlessly in depth as the page scrolls and pointer moves.
   ============================================================================ */
interface DriftFeather {
  x: number;
  y: number;
  size: number;
  angle: number;
  spinSpeed: number;
  swayAmp: number;
  swayFreq: number;
  fallSpeed: number;
  phase: number;
  depth: number; // 0.45..1.15
  tone: "obsidian" | "crimson" | "amber" | "indigo";
}

export function WeightlessDriftLayer() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = useReducedMotionFlag();
    let w = 0;
    let h = 0;
    let dpr = 1;
    let raf = 0;
    let visible = true;
    let lastScrollY = window.scrollY;
    let scrollBoost = 0;
    let breezeX = 0;

    const isMobile = () => window.innerWidth < 768;

    const feathers: DriftFeather[] = [];
    const tones: DriftFeather["tone"][] = ["obsidian", "crimson", "amber", "indigo"];

    const initFeathers = () => {
      feathers.length = 0;
      const count = isMobile() ? Math.max(40, Math.round(h / 62)) : 48;
      const phone = isMobile();
      for (let i = 0; i < count; i++) {
        const depth = 0.55 + Math.random() * 0.65;
        // Phones: keep most feathers drifting in the side margins beside the cards
        let fx = Math.random() * w;
        if (phone && i % 4 !== 3) {
          fx = i % 2 === 0 ? w * (0.035 + Math.random() * 0.05) : w * (0.915 + Math.random() * 0.05);
        }
        feathers.push({
          x: fx,
          y: Math.random() * h,
          size: (26 + Math.random() * 26) * depth * (phone ? 0.95 : 1),
          angle: Math.random() * Math.PI * 2,
          spinSpeed: (Math.random() - 0.5) * 0.55,
          swayAmp: (22 + Math.random() * 34) * (phone ? 0.18 : 1),
          swayFreq: 0.45 + Math.random() * 0.55,
          fallSpeed: (10 + Math.random() * 14) * depth,
          phase: Math.random() * Math.PI * 2,
          depth,
          tone: tones[i % tones.length],
        });
      }
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = Math.max(1, rect.width);
      h = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, isMobile() ? 1.25 : 1.5);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (feathers.length === 0) initFeathers();
    };
    resize();

    const onScroll = () => {
      const dy = window.scrollY - lastScrollY;
      lastScrollY = window.scrollY;
      scrollBoost = Math.max(-28, Math.min(28, scrollBoost + dy * 0.14));
    };

    const onPointerMove = (e: PointerEvent) => {
      breezeX = ((e.clientX / Math.max(1, window.innerWidth)) - 0.5) * 18;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
      },
      { rootMargin: "150px" }
    );
    io.observe(canvas);

    const featherBoost = isMobile() ? 2.6 : 1;
    const paletteMap: Record<DriftFeather["tone"], { fill: string; edge: string; quill: string }> = {
      obsidian: {
        fill: `rgba(38, 42, 58, ${Math.min(0.85, 0.22 * featherBoost)})`,
        edge: `rgba(38, 42, 58, ${Math.min(0.85, 0.38 * featherBoost)})`,
        quill: `rgba(30, 34, 48, ${Math.min(0.85, 0.52 * featherBoost)})`,
      },
      crimson: {
        fill: `rgba(214, 78, 64, ${Math.min(0.85, 0.22 * featherBoost)})`,
        edge: `rgba(196, 62, 48, ${Math.min(0.85, 0.38 * featherBoost)})`,
        quill: `rgba(168, 48, 38, ${Math.min(0.85, 0.5 * featherBoost)})`,
      },
      amber: {
        fill: `rgba(212, 146, 48, ${Math.min(0.85, 0.24 * featherBoost)})`,
        edge: `rgba(186, 118, 28, ${Math.min(0.85, 0.4 * featherBoost)})`,
        quill: `rgba(156, 94, 18, ${Math.min(0.85, 0.52 * featherBoost)})`,
      },
      indigo: {
        fill: `rgba(92, 82, 212, ${Math.min(0.85, 0.2 * featherBoost)})`,
        edge: `rgba(76, 66, 188, ${Math.min(0.85, 0.36 * featherBoost)})`,
        quill: `rgba(62, 54, 162, ${Math.min(0.85, 0.48 * featherBoost)})`,
      },
    };

    const drawFeather = (f: DriftFeather, t: number) => {
      const colors = paletteMap[f.tone];
      const tumble = 0.52 + 0.48 * Math.abs(Math.cos(t * 0.8 + f.phase));
      const len = f.size;
      const halfW = len * 0.27;

      ctx.save();
      ctx.translate(f.x + Math.sin(t * f.swayFreq + f.phase) * f.swayAmp, f.y);
      ctx.rotate(f.angle + Math.sin(t * 0.7 + f.phase) * 0.28);
      ctx.scale(1, tumble);

      // Soft weightless shadow offset
      ctx.save();
      ctx.translate(5, 8);
      ctx.beginPath();
      ctx.moveTo(-len * 0.55, 0);
      ctx.bezierCurveTo(-len * 0.2, -halfW, len * 0.28, -halfW * 0.9, len * 0.55, 0);
      ctx.bezierCurveTo(len * 0.28, halfW * 0.9, -len * 0.2, halfW, -len * 0.55, 0);
      ctx.fillStyle = "rgba(18, 18, 26, 0.08)";
      ctx.fill();
      ctx.restore();

      // Feather vane body with delicate notches
      ctx.beginPath();
      ctx.moveTo(-len * 0.52, 0);
      ctx.bezierCurveTo(-len * 0.25, -halfW * 0.95, len * 0.02, -halfW * 1.05, len * 0.12, -halfW * 0.88);
      ctx.lineTo(len * 0.06, -halfW * 0.45);
      ctx.lineTo(len * 0.2, -halfW * 0.82);
      ctx.bezierCurveTo(len * 0.36, -halfW * 0.65, len * 0.48, -halfW * 0.28, len * 0.56, 0);
      ctx.bezierCurveTo(len * 0.45, halfW * 0.32, len * 0.28, halfW * 0.78, len * 0.05, halfW * 0.86);
      ctx.lineTo(-len * 0.02, halfW * 0.44);
      ctx.lineTo(-len * 0.1, halfW * 0.84);
      ctx.bezierCurveTo(-len * 0.3, halfW * 0.76, -len * 0.45, halfW * 0.36, -len * 0.52, 0);
      ctx.closePath();

      ctx.fillStyle = colors.fill;
      ctx.fill();
      ctx.strokeStyle = colors.edge;
      ctx.lineWidth = 1.05;
      ctx.stroke();

      // Fine internal barb striations
      ctx.beginPath();
      for (let b = -3; b <= 3; b++) {
        const bx = (b / 4) * len * 0.45;
        ctx.moveTo(bx, 0);
        ctx.lineTo(bx + len * 0.1, -halfW * 0.68);
        ctx.moveTo(bx, 0);
        ctx.lineTo(bx + len * 0.09, halfW * 0.65);
      }
      ctx.strokeStyle = colors.edge;
      ctx.globalAlpha = 0.45;
      ctx.lineWidth = 0.7;
      ctx.stroke();
      ctx.globalAlpha = 1;

      // Curved central rachis (quill) extending subtly past base
      ctx.beginPath();
      ctx.moveTo(-len * 0.72, halfW * 0.12);
      ctx.quadraticCurveTo(0, -halfW * 0.08, len * 0.54, 0);
      ctx.strokeStyle = colors.quill;
      ctx.lineWidth = 1.35;
      ctx.lineCap = "round";
      ctx.stroke();

      ctx.restore();
    };

    let time = 1.2;

    const render = (dt: number) => {
      time += dt;
      scrollBoost *= 0.9;
      ctx.clearRect(0, 0, w, h);

      for (const f of feathers) {
        f.y += (f.fallSpeed * dt) - scrollBoost * f.depth * 0.35;
        f.x += (breezeX * dt * f.depth);
        f.angle += f.spinSpeed * dt;

        if (f.y > h + 70) {
          f.y = -60;
          f.x = Math.random() * w;
        } else if (f.y < -70) {
          f.y = h + 60;
          f.x = Math.random() * w;
        }
        if (f.x > w + 70) f.x = -60;
        if (f.x < -70) f.x = w + 60;

        drawFeather(f, time);
      }
    };

    render(0);

    if (reduced) {
      return () => {
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("pointermove", onPointerMove);
        ro.disconnect();
        io.disconnect();
      };
    }

    let last = performance.now();
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (!visible) {
        last = now;
        return;
      }
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      render(dt);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointerMove);
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[1] h-full w-full"
    />
  );
}
