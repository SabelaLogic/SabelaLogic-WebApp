"use client";

import { useEffect, useRef, useState } from "react";

/**
 * 1. LuminousTrailCanvas
 * Glowing crimson/signal particles and silky light trails moving in real time behind a headline.
 * Lazy-mounts on approach, pauses offscreen, lighter on mobile, respects prefers-reduced-motion.
 */
export function LuminousTrailCanvas({
  className = "",
  density = "normal",
}: {
  className?: string;
  density?: "subtle" | "normal";
}) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [engaged, setEngaged] = useState(false);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setEngaged(true);
          io.disconnect();
        }
      },
      { rootMargin: "220px 0px" }
    );
    io.observe(host);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!engaged) return;
    const canvas = canvasRef.current;
    const host = hostRef.current;
    if (!canvas || !host) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobile = window.innerWidth < 768;
    const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.75);

    let w = 0;
    let h = 0;
    const resize = () => {
      const rect = host.getBoundingClientRect();
      w = Math.max(1, Math.floor(rect.width));
      h = Math.max(1, Math.floor(rect.height));
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const baseCount = density === "subtle" ? 26 : 44;
    const count = isMobile ? Math.round(baseCount * 0.5) : baseCount;
    // Crimson/signal red primary with warm ember accents
    const palette = [
      { r: 224, g: 74, b: 58 },
      { r: 245, g: 88, b: 68 },
      { r: 224, g: 74, b: 58 },
      { r: 242, g: 169, b: 59 },
    ];

    const particles = Array.from({ length: count }, (_, i) => {
      const col = palette[i % palette.length];
      const angle = (i / count) * Math.PI * 2 + (i % 5) * 0.37;
      const speed = 0.35 + (i % 7) * 0.1;
      return {
        x: ((i * 73.1) % 100) * 0.01 * w,
        y: ((i * 41.7) % 100) * 0.01 * h,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed * 0.65,
        size: 1.3 + (i % 4) * 0.55,
        alpha: 0.34 + (i % 5) * 0.11,
        col,
        trail: [] as Array<{ x: number; y: number }>,
        phase: i * 0.6,
      };
    });

    const pointer = { x: w * 0.5, y: h * 0.5, active: false };
    const onPointerMove = (e: PointerEvent) => {
      const rect = host.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    };
    const onPointerLeave = () => {
      pointer.active = false;
    };
    if (!isMobile && !reducedMotion) {
      host.addEventListener("pointermove", onPointerMove, { passive: true });
      host.addEventListener("pointerleave", onPointerLeave, { passive: true });
    }

    let inView = true;
    const visIo = new IntersectionObserver(
      (entries) => {
        inView = entries.some((e) => e.isIntersecting);
      },
      { threshold: 0.01 }
    );
    visIo.observe(host);

    let raf = 0;
    let t = 0;
    const maxTrail = isMobile ? 8 : 15;

    const drawFrame = (animate: boolean) => {
      ctx.clearRect(0, 0, w, h);
      t += 0.01;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (animate) {
          p.vx += Math.cos(t + p.phase + p.y * 0.006) * 0.016;
          p.vy += Math.sin(t * 0.9 + p.phase + p.x * 0.005) * 0.012;

          if (pointer.active) {
            const dx = pointer.x - p.x;
            const dy = pointer.y - p.y;
            const distSq = dx * dx + dy * dy;
            if (distSq > 900 && distSq < 86000) {
              const force = 0.024 / Math.sqrt(distSq);
              p.vx += dx * force;
              p.vy += dy * force;
            }
          }

          p.vx *= 0.985;
          p.vy *= 0.985;
          p.x += p.vx;
          p.y += p.vy;

          if (p.x < -20) p.x = w + 20;
          if (p.x > w + 20) p.x = -20;
          if (p.y < -20) p.y = h + 20;
          if (p.y > h + 20) p.y = -20;

          p.trail.push({ x: p.x, y: p.y });
          if (p.trail.length > maxTrail) p.trail.shift();
        }

        if (p.trail.length > 1) {
          for (let j = 1; j < p.trail.length; j++) {
            const a = p.trail[j - 1];
            const b = p.trail[j];
            if (Math.abs(a.x - b.x) > 80 || Math.abs(a.y - b.y) > 80) continue;
            const ratio = j / p.trail.length;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(${p.col.r},${p.col.g},${p.col.b},${(ratio * p.alpha * 0.65).toFixed(3)})`;
            ctx.lineWidth = Math.max(0.7, p.size * ratio * 1.15);
            ctx.stroke();
          }
        }

        const glow = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 5.6);
        glow.addColorStop(0, `rgba(${p.col.r},${p.col.g},${p.col.b},${(p.alpha * 0.95).toFixed(3)})`);
        glow.addColorStop(0.45, `rgba(${p.col.r},${p.col.g},${p.col.b},${(p.alpha * 0.25).toFixed(3)})`);
        glow.addColorStop(1, `rgba(${p.col.r},${p.col.g},${p.col.b},0)`);
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 5.6, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    if (reducedMotion) {
      drawFrame(false);
    } else {
      const loop = () => {
        if (inView && !document.hidden) drawFrame(true);
        raf = window.requestAnimationFrame(loop);
      };
      raf = window.requestAnimationFrame(loop);
    }

    window.addEventListener("resize", resize);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      host.removeEventListener("pointermove", onPointerMove);
      host.removeEventListener("pointerleave", onPointerLeave);
      visIo.disconnect();
    };
  }, [engaged, density]);

  return (
    <div ref={hostRef} aria-hidden="true" className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {engaged && <canvas ref={canvasRef} className="h-full w-full" />}
    </div>
  );
}

/**
 * 2. NocturneForestCanvas
 * Dark cinematic 3D layered forest-like silhouettes with a volumetric moving blue light beam.
 * Lazy-mounts on approach, pauses offscreen, lighter on mobile, respects prefers-reduced-motion.
 */
export function NocturneForestCanvas({ className = "" }: { className?: string }) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [engaged, setEngaged] = useState(false);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setEngaged(true);
          io.disconnect();
        }
      },
      { rootMargin: "260px 0px" }
    );
    io.observe(host);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!engaged) return;
    const canvas = canvasRef.current;
    const host = hostRef.current;
    if (!canvas || !host) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobile = window.innerWidth < 768;
    const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.2 : 1.5);

    let w = 0;
    let h = 0;
    const resize = () => {
      const rect = host.getBoundingClientRect();
      w = Math.max(1, Math.floor(rect.width));
      h = Math.max(1, Math.floor(rect.height));
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    let inView = true;
    const visIo = new IntersectionObserver(
      (entries) => {
        inView = entries.some((e) => e.isIntersecting);
      },
      { threshold: 0.01 }
    );
    visIo.observe(host);

    // Three depth planes of tall minimalist tree/pillar silhouettes
    const trunkCount = isMobile ? 14 : 26;
    const trunks = Array.from({ length: trunkCount }, (_, i) => {
      const layer = i % 3; // 0 = far, 1 = mid, 2 = near
      return {
        xNorm: ((i * 39.7 + layer * 13) % 100) / 100,
        width: layer === 0 ? 5 : layer === 1 ? 10 : 18,
        lean: (((i * 17) % 11) - 5) * 0.6,
        layer,
        branchY: 0.18 + ((i * 29) % 45) / 100,
      };
    });

    const motes = Array.from({ length: isMobile ? 18 : 34 }, (_, i) => ({
      x: ((i * 53) % 100) / 100,
      y: ((i * 71) % 100) / 100,
      r: 1 + (i % 3) * 0.6,
      s: 0.0003 + (i % 5) * 0.00015,
    }));

    let t = 0;
    let raf = 0;

    const render = () => {
      ctx.clearRect(0, 0, w, h);
      if (!reducedMotion) t += 0.008;

      // Moving cool-blue volumetric light source gliding through the dark forest
      const lx = w * (0.5 + Math.sin(t * 0.65) * 0.34);
      const ly = h * (0.38 + Math.cos(t * 0.45) * 0.16);

      // Wide volumetric blue aura
      const aura = ctx.createRadialGradient(lx, ly, 12, lx, ly, Math.max(w, h) * 0.58);
      aura.addColorStop(0, "rgba(56, 189, 248, 0.24)");
      aura.addColorStop(0.28, "rgba(37, 99, 235, 0.14)");
      aura.addColorStop(0.65, "rgba(15, 23, 42, 0.06)");
      aura.addColorStop(1, "rgba(7, 8, 10, 0)");
      ctx.fillStyle = aura;
      ctx.fillRect(0, 0, w, h);

      // Diagonal light shafts radiating from the blue orb
      for (let r = -1; r <= 1; r++) {
        const beamGrad = ctx.createLinearGradient(lx, ly, lx + r * 260, h);
        beamGrad.addColorStop(0, "rgba(96, 165, 250, 0.11)");
        beamGrad.addColorStop(1, "rgba(15, 23, 42, 0)");
        ctx.fillStyle = beamGrad;
        ctx.beginPath();
        ctx.moveTo(lx - 18, ly);
        ctx.lineTo(lx + 18, ly);
        ctx.lineTo(lx + r * 280 + 130, h);
        ctx.lineTo(lx + r * 280 - 130, h);
        ctx.closePath();
        ctx.fill();
      }

      // Layered 3D forest silhouettes with blue rim lighting facing the light source
      for (let layer = 0; layer < 3; layer++) {
        const parallaxX = Math.sin(t * 0.35) * (layer + 1) * 7;
        for (const tr of trunks) {
          if (tr.layer !== layer) continue;
          const x = tr.xNorm * w + parallaxX;
          const dist = Math.abs(x - lx);
          const rim = Math.max(0, 1 - dist / (w * 0.36)) * (0.28 + layer * 0.16);
          const fillAlpha = layer === 0 ? 0.38 : layer === 1 ? 0.62 : 0.85;

          ctx.fillStyle = `rgba(6, 9, 15, ${fillAlpha})`;
          ctx.beginPath();
          ctx.moveTo(x - tr.width * 0.5, h);
          ctx.lineTo(x - tr.width * 0.32 + tr.lean, 0);
          ctx.lineTo(x + tr.width * 0.32 + tr.lean, 0);
          ctx.lineTo(x + tr.width * 0.5, h);
          ctx.closePath();
          ctx.fill();

          // Subtle diagonal canopy bough
          ctx.strokeStyle = `rgba(6, 9, 15, ${fillAlpha * 0.9})`;
          ctx.lineWidth = Math.max(1.5, tr.width * 0.25);
          ctx.beginPath();
          ctx.moveTo(x, h * tr.branchY);
          ctx.lineTo(x + (tr.lean >= 0 ? 1 : -1) * (28 + layer * 18), h * (tr.branchY - 0.08));
          ctx.stroke();

          // Blue rim highlight on the trunk edge facing the light
          if (rim > 0.03) {
            const side = lx < x ? -1 : 1;
            ctx.strokeStyle = `rgba(125, 211, 252, ${rim.toFixed(3)})`;
            ctx.lineWidth = 1.1;
            ctx.beginPath();
            ctx.moveTo(x + side * tr.width * 0.45, h);
            ctx.lineTo(x + side * tr.width * 0.3 + tr.lean, 0);
            ctx.stroke();
          }
        }
      }

      // Drifting blue-lit forest mist motes
      for (const m of motes) {
        const mx = ((m.x + t * m.s * 6) % 1) * w;
        const my = ((m.y - t * m.s * 4 + 1) % 1) * h;
        const d = Math.hypot(mx - lx, my - ly);
        const lit = Math.max(0.1, 1 - d / (w * 0.42));
        ctx.fillStyle = `rgba(147, 197, 253, ${(lit * 0.65).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(mx, my, m.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    if (reducedMotion) {
      render();
    } else {
      const loop = () => {
        if (inView && !document.hidden) render();
        raf = window.requestAnimationFrame(loop);
      };
      raf = window.requestAnimationFrame(loop);
    }

    window.addEventListener("resize", resize);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      visIo.disconnect();
    };
  }, [engaged]);

  return (
    <div ref={hostRef} aria-hidden="true" className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {engaged && <canvas ref={canvasRef} className="h-full w-full opacity-95" />}
    </div>
  );
}

/**
 * 3. DepthCorridorCanvas
 * A glowing 3D perspective wireframe & particle world the visitor travels through as they scroll.
 * Pure light, lines, and nodes in SabelaLogic's obsidian/signal/amber palette.
 */
export function DepthCorridorCanvas({ className = "" }: { className?: string }) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [engaged, setEngaged] = useState(false);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setEngaged(true);
          io.disconnect();
        }
      },
      { rootMargin: "260px 0px" }
    );
    io.observe(host);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!engaged) return;
    const canvas = canvasRef.current;
    const host = hostRef.current;
    if (!canvas || !host) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobile = window.innerWidth < 768;
    const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.2 : 1.6);

    let w = 0;
    let h = 0;
    const resize = () => {
      const rect = host.getBoundingClientRect();
      w = Math.max(1, Math.floor(rect.width));
      h = Math.max(1, Math.floor(rect.height));
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    let inView = true;
    const visIo = new IntersectionObserver(
      (entries) => {
        inView = entries.some((e) => e.isIntersecting);
      },
      { threshold: 0.01 }
    );
    visIo.observe(host);

    const ringCount = isMobile ? 7 : 12;
    const starCount = isMobile ? 28 : 56;
    const stars = Array.from({ length: starCount }, (_, i) => ({
      x: (((i * 37) % 100) / 100 - 0.5) * 2.2,
      y: (((i * 61) % 100) / 100 - 0.5) * 1.5,
      z: ((i * 19) % 100) / 100,
      warm: i % 3 === 0,
    }));

    let scrollProgress = 0;
    let smoothProgress = 0;
    const updateScroll = () => {
      const rect = host.getBoundingClientRect();
      const total = rect.height + window.innerHeight;
      const raw = (window.innerHeight - rect.top) / Math.max(1, total);
      scrollProgress = Math.max(0, Math.min(1, raw));
    };
    updateScroll();

    let raf = 0;
    let drift = 0;

    const render = () => {
      ctx.clearRect(0, 0, w, h);
      const cx = w * 0.5;
      const cy = h * 0.48;
      const focal = Math.min(w, h) * 0.72;

      smoothProgress += (scrollProgress - smoothProgress) * 0.08;
      if (!reducedMotion) drift += 0.0012;
      const travel = smoothProgress * 2.8 + drift;

      const railAngles = [0.22, 0.78, 1.22, 1.78];
      ctx.lineWidth = 1;
      for (const a of railAngles) {
        const rad = a * Math.PI;
        const ex = cx + Math.cos(rad) * w * 0.75;
        const ey = cy + Math.sin(rad) * h * 0.75;
        const grad = ctx.createLinearGradient(cx, cy, ex, ey);
        grad.addColorStop(0, "rgba(224,74,58,0.0)");
        grad.addColorStop(0.35, "rgba(224,74,58,0.16)");
        grad.addColorStop(1, "rgba(242,169,59,0.06)");
        ctx.strokeStyle = grad;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(ex, ey);
        ctx.stroke();
      }

      for (let i = 0; i < ringCount; i++) {
        const z = 1 - ((i / ringCount + travel * 0.25) % 1);
        const depth = Math.max(0.06, z);
        const scale = focal / (depth * 3.1);
        const rw = scale * 1.45;
        const rh = scale * 0.86;
        const alpha = Math.sin(depth * Math.PI) * 0.3;
        if (alpha <= 0.01) continue;

        ctx.strokeStyle =
          i % 2 === 0
            ? `rgba(224,74,58,${alpha.toFixed(3)})`
            : `rgba(242,169,59,${(alpha * 0.88).toFixed(3)})`;
        ctx.lineWidth = Math.max(0.6, (1 - depth) * 1.45);

        const cut = Math.min(rw, rh) * 0.22;
        ctx.beginPath();
        ctx.moveTo(cx - rw + cut, cy - rh);
        ctx.lineTo(cx + rw - cut, cy - rh);
        ctx.lineTo(cx + rw, cy - rh + cut);
        ctx.lineTo(cx + rw, cy + rh - cut);
        ctx.lineTo(cx + rw - cut, cy + rh);
        ctx.lineTo(cx - rw + cut, cy + rh);
        ctx.lineTo(cx - rw, cy + rh - cut);
        ctx.lineTo(cx - rw, cy - rh + cut);
        ctx.closePath();
        ctx.stroke();
      }

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const z = 1 - ((s.z + travel * 0.32) % 1);
        const depth = Math.max(0.08, z);
        const sx = cx + (s.x * focal) / (depth * 2.2);
        const sy = cy + (s.y * focal) / (depth * 2.2);
        if (sx < -10 || sx > w + 10 || sy < -10 || sy > h + 10) continue;

        const r = Math.max(0.8, (1 - depth) * 2.4);
        const alpha = Math.sin(depth * Math.PI) * 0.65;
        ctx.fillStyle = s.warm
          ? `rgba(242,169,59,${alpha.toFixed(3)})`
          : `rgba(244,241,234,${(alpha * 0.85).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(sx, sy, r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    if (reducedMotion) {
      render();
    } else {
      window.addEventListener("scroll", updateScroll, { passive: true });
      const loop = () => {
        if (inView && !document.hidden) render();
        raf = window.requestAnimationFrame(loop);
      };
      raf = window.requestAnimationFrame(loop);
    }

    window.addEventListener("resize", resize);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", resize);
      visIo.disconnect();
    };
  }, [engaged]);

  return (
    <div ref={hostRef} aria-hidden="true" className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {engaged && <canvas ref={canvasRef} className="h-full w-full opacity-90" />}
    </div>
  );
}

/**
 * 4. WeightlessDriftLayer
 * Weightless drifting feathers gliding softly across the section as the visitor scrolls.
 * Paired with gentle floating build mockups. Lazy-mounts on approach, pauses offscreen, lighter on mobile.
 */
export function WeightlessDriftLayer({ className = "" }: { className?: string }) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [engaged, setEngaged] = useState(false);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setEngaged(true);
          io.disconnect();
        }
      },
      { rootMargin: "220px 0px" }
    );
    io.observe(host);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!engaged) return;
    const canvas = canvasRef.current;
    const host = hostRef.current;
    if (!canvas || !host) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobile = window.innerWidth < 768;
    const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.2 : 1.5);

    let w = 0;
    let h = 0;
    const resize = () => {
      const rect = host.getBoundingClientRect();
      w = Math.max(1, Math.floor(rect.width));
      h = Math.max(1, Math.floor(rect.height));
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    let inView = true;
    const visIo = new IntersectionObserver(
      (entries) => {
        inView = entries.some((e) => e.isIntersecting);
      },
      { threshold: 0.01 }
    );
    visIo.observe(host);

    const count = isMobile ? 7 : 14;
    const feathers = Array.from({ length: count }, (_, i) => ({
      x: ((i * 37.3 + 9) % 100) / 100,
      y: ((i * 59.1 + 5) % 100) / 100,
      size: 14 + (i % 4) * 5,
      phase: i * 1.15,
      speed: 0.25 + (i % 5) * 0.08,
      depth: 0.5 + (i % 3) * 0.35,
      warm: i % 3 === 0,
    }));

    let scrollOffset = 0;
    let smoothScroll = 0;
    const onScroll = () => {
      const rect = host.getBoundingClientRect();
      scrollOffset = -rect.top * 0.14;
    };
    onScroll();

    let t = 0;
    let raf = 0;

    const drawFeather = (x: number, y: number, size: number, angle: number, warm: boolean, alpha: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);

      // Translucent feather vane
      ctx.fillStyle = warm
        ? `rgba(224, 74, 58, ${(alpha * 0.18).toFixed(3)})`
        : `rgba(67, 56, 202, ${(alpha * 0.15).toFixed(3)})`;
      ctx.beginPath();
      ctx.moveTo(-size, 0);
      ctx.quadraticCurveTo(-size * 0.2, -size * 0.42, size, 0);
      ctx.quadraticCurveTo(-size * 0.15, size * 0.36, -size, 0);
      ctx.fill();

      // Delicate central quill
      ctx.strokeStyle = warm
        ? `rgba(224, 74, 58, ${(alpha * 0.45).toFixed(3)})`
        : `rgba(24, 24, 27, ${(alpha * 0.32).toFixed(3)})`;
      ctx.lineWidth = 0.9;
      ctx.beginPath();
      ctx.moveTo(-size * 1.18, 0.5);
      ctx.quadraticCurveTo(0, -size * 0.06, size * 0.95, 0);
      ctx.stroke();

      ctx.restore();
    };

    const render = () => {
      ctx.clearRect(0, 0, w, h);
      smoothScroll += (scrollOffset - smoothScroll) * 0.08;
      if (!reducedMotion) t += 0.012;

      for (const f of feathers) {
        const fx = ((f.x * w + Math.sin(t * f.speed + f.phase) * 34 + w) % (w + 60)) - 30;
        const fyRaw = f.y * h + smoothScroll * f.depth + Math.cos(t * f.speed * 0.7 + f.phase) * 18;
        const fy = ((fyRaw % (h + 60)) + (h + 60)) % (h + 60) - 30;
        const angle = Math.sin(t * f.speed + f.phase) * 0.42 - 0.35;
        drawFeather(fx, fy, f.size, angle, f.warm, 0.55 + f.depth * 0.25);
      }
    };

    if (reducedMotion) {
      render();
    } else {
      window.addEventListener("scroll", onScroll, { passive: true });
      const loop = () => {
        if (inView && !document.hidden) render();
        raf = window.requestAnimationFrame(loop);
      };
      raf = window.requestAnimationFrame(loop);
    }

    window.addEventListener("resize", resize);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", resize);
      visIo.disconnect();
    };
  }, [engaged]);

  return (
    <div ref={hostRef} aria-hidden="true" className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {engaged && <canvas ref={canvasRef} className="h-full w-full" />}
    </div>
  );
}
