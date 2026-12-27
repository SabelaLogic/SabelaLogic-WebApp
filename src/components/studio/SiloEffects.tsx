"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Lightweight Canvas Particle Field:
 * Crisp drifting dots that connect with hairline segments and react to pointer proximity.
 * Lazy-initialised via IntersectionObserver and paused immediately when offscreen.
 */
export function ParticleFieldCanvas({
  color = "242, 169, 59",
  lineColor = "224, 74, 58",
  count = 46,
  className = "",
}: {
  color?: string;
  lineColor?: string;
  count?: number;
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let rafId = 0;
    let active = false;
    let initialized = false;
    let dots: { x: number; y: number; vx: number; vy: number; r: number }[] = [];
    const pointer = { x: -999, y: -999 };
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!initialized) {
        const n = rect.width < 640 ? Math.min(count, 26) : count;
        dots = Array.from({ length: n }, () => ({
          x: Math.random() * rect.width,
          y: Math.random() * rect.height,
          vx: (Math.random() - 0.5) * 0.45,
          vy: (Math.random() - 0.5) * 0.45,
          r: 1.2 + Math.random() * 1.4,
        }));
        initialized = true;
      }
    };

    const draw = () => {
      if (!active) return;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        const dx = pointer.x - d.x;
        const dy = pointer.y - d.y;
        const dist = Math.hypot(dx, dy);
        if (dist > 1 && dist < 120) {
          d.vx -= (dx / dist) * 0.03;
          d.vy -= (dy / dist) * 0.03;
        }
        d.vx *= 0.992;
        d.vy *= 0.992;
        d.x += d.vx;
        d.y += d.vy;
        if (d.x < 0 || d.x > w) d.vx *= -1;
        if (d.y < 0 || d.y > h) d.vy *= -1;

        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${color}, 0.45)`;
        ctx.fill();

        for (let j = i + 1; j < dots.length; j++) {
          const o = dots[j];
          const ldist = Math.hypot(d.x - o.x, d.y - o.y);
          if (ldist < 110) {
            ctx.beginPath();
            ctx.moveTo(d.x, d.y);
            ctx.lineTo(o.x, o.y);
            ctx.strokeStyle = `rgba(${lineColor}, ${(1 - ldist / 110) * 0.22})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }
      rafId = requestAnimationFrame(draw);
    };

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
    };

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries[0]?.isIntersecting ?? false;
        if (visible && !active) {
          active = true;
          resize();
          rafId = requestAnimationFrame(draw);
        } else if (!visible && active) {
          active = false;
          cancelAnimationFrame(rafId);
        }
      },
      { rootMargin: "120px" },
    );

    io.observe(canvas);
    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      active = false;
      cancelAnimationFrame(rafId);
      io.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
    };
  }, [color, lineColor, count]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={["pointer-events-none absolute inset-0 h-full w-full opacity-75", className].join(" ")}
    />
  );
}

/**
 * Lightweight Fluid Ink Wash Canvas:
 * Swirling pointer-reactive colour blooms with gentle idle drift.
 * Lazy-initialised on view and paused when offscreen.
 */
export function FluidInkCanvas({
  palette = ["rgba(224,74,58,0.16)", "rgba(242,169,59,0.13)", "rgba(52,211,153,0.12)"],
  className = "",
}: {
  palette?: string[];
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let active = false;
    let t = 0;
    const splats: { x: number; y: number; vx: number; vy: number; r: number; life: number; color: string }[] = [];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(rect.width * 0.5));
      canvas.height = Math.max(1, Math.floor(rect.height * 0.5));
    };

    const draw = () => {
      if (!active) return;
      t += 0.014;
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      // Gentle ambient ink clouds
      for (let i = 0; i < 3; i++) {
        const cx = w * (0.25 + i * 0.26) + Math.sin(t * (0.7 + i * 0.2) + i) * w * 0.09;
        const cy = h * (0.35 + (i % 2) * 0.3) + Math.cos(t * (0.6 + i * 0.15) + i) * h * 0.11;
        const radius = Math.min(w, h) * (0.34 + i * 0.06);
        const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
        grad.addColorStop(0, palette[i % palette.length]);
        grad.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);
      }

      // Interactive pointer splats
      for (let i = splats.length - 1; i >= 0; i--) {
        const s = splats[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vx *= 0.94;
        s.vy *= 0.94;
        s.r += 1.4;
        s.life -= 0.02;
        if (s.life <= 0) {
          splats.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = s.life;
        const g = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r);
        g.addColorStop(0, s.color);
        g.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = g;
        ctx.fillRect(s.x - s.r, s.y - s.r, s.r * 2, s.r * 2);
        ctx.globalAlpha = 1;
      }

      rafId = requestAnimationFrame(draw);
    };

    const onMove = (e: PointerEvent) => {
      if (!active) return;
      const rect = canvas.getBoundingClientRect();
      if (e.clientY < rect.top || e.clientY > rect.bottom) return;
      if (splats.length > 14) splats.shift();
      splats.push({
        x: (e.clientX - rect.left) * 0.5,
        y: (e.clientY - rect.top) * 0.5,
        vx: (e.movementX || 0) * 0.12,
        vy: (e.movementY || 0) * 0.12,
        r: 42,
        life: 0.9,
        color: palette[Math.floor(Math.random() * palette.length)],
      });
    };

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries[0]?.isIntersecting ?? false;
        if (visible && !active) {
          active = true;
          resize();
          rafId = requestAnimationFrame(draw);
        } else if (!visible && active) {
          active = false;
          cancelAnimationFrame(rafId);
        }
      },
      { rootMargin: "120px" },
    );

    io.observe(canvas);
    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      active = false;
      cancelAnimationFrame(rafId);
      io.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
    };
  }, [palette]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={["pointer-events-none absolute inset-0 h-full w-full", className].join(" ")}
    />
  );
}

/**
 * Lightweight 2D Bouncy Physics Chips Stage:
 * Crisp linework tokens that drop, bounce elastically, and can be tapped to toss.
 * Lazy-initialised on view and paused when offscreen.
 */
export function PhysicsChipsStage({
  items,
  tone = "chalk",
  accentColor = "#c23627",
}: {
  items: string[];
  tone?: "chalk" | "obsidian";
  accentColor?: string;
}) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const chipRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const bodiesRef = useRef<{ x: number; y: number; vx: number; vy: number; r: number; w: number; h: number }[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setReady(true);
      return;
    }

    let rafId = 0;
    let active = false;
    let initialized = false;

    const initBodies = () => {
      const rect = stage.getBoundingClientRect();
      const sw = Math.max(rect.width, 280);
      bodiesRef.current = items.map((_, i) => {
        const el = chipRefs.current[i];
        const w = el ? el.offsetWidth : 124;
        const h = el ? el.offsetHeight : 34;
        return {
          x: Math.min(Math.max(12, ((i + 0.5) / items.length) * (sw - w)), sw - w - 12),
          y: -16 - i * 26,
          vx: (i % 2 === 0 ? 1 : -1) * (0.9 + (i % 3) * 0.45),
          vy: 0,
          r: (i % 2 === 0 ? -1 : 1) * (2 + (i % 4)),
          w,
          h,
        };
      });
      initialized = true;
      setReady(true);
    };

    const step = () => {
      if (!active) return;
      const rect = stage.getBoundingClientRect();
      const sw = rect.width;
      const sh = rect.height;
      const bodies = bodiesRef.current;

      for (let i = 0; i < bodies.length; i++) {
        const b = bodies[i];
        b.vy += 0.34; // gravity
        b.x += b.vx;
        b.y += b.vy;
        b.vx *= 0.992;

        if (b.x < 6) {
          b.x = 6;
          b.vx = Math.abs(b.vx) * 0.78;
        } else if (b.x + b.w > sw - 6) {
          b.x = sw - b.w - 6;
          b.vx = -Math.abs(b.vx) * 0.78;
        }

        if (b.y + b.h > sh - 8) {
          b.y = sh - b.h - 8;
          b.vy = -Math.abs(b.vy) * 0.58;
          if (Math.abs(b.vy) < 0.7) b.vy = 0;
          b.vx *= 0.94;
        }

        // Light chip-to-chip separation
        for (let j = i + 1; j < bodies.length; j++) {
          const o = bodies[j];
          const overlapX = Math.min(b.x + b.w, o.x + o.w) - Math.max(b.x, o.x);
          const overlapY = Math.min(b.y + b.h, o.y + o.h) - Math.max(b.y, o.y);
          if (overlapX > 0 && overlapY > 0) {
            if (overlapX < overlapY) {
              const push = overlapX * 0.35;
              if (b.x < o.x) {
                b.x -= push;
                o.x += push;
              } else {
                b.x += push;
                o.x -= push;
              }
            } else {
              const push = overlapY * 0.35;
              if (b.y < o.y) {
                b.y -= push;
                o.y += push;
              } else {
                b.y += push;
                o.y -= push;
              }
            }
          }
        }

        const el = chipRefs.current[i];
        if (el) {
          el.style.transform = `translate3d(${b.x.toFixed(1)}px, ${b.y.toFixed(1)}px, 0) rotate(${b.r.toFixed(1)}deg)`;
        }
      }
      rafId = requestAnimationFrame(step);
    };

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries[0]?.isIntersecting ?? false;
        if (visible && !active) {
          active = true;
          if (!initialized) initBodies();
          rafId = requestAnimationFrame(step);
        } else if (!visible && active) {
          active = false;
          cancelAnimationFrame(rafId);
        }
      },
      { rootMargin: "80px" },
    );

    io.observe(stage);
    return () => {
      active = false;
      cancelAnimationFrame(rafId);
      io.disconnect();
    };
  }, [items]);

  const toss = (idx: number) => {
    const b = bodiesRef.current[idx];
    if (!b) return;
    b.vy = -8.5 - Math.random() * 3.5;
    b.vx = (Math.random() - 0.5) * 7.5;
    b.r = (Math.random() - 0.5) * 10;
  };

  const isChalk = tone === "chalk";

  return (
    <div
      ref={stageRef}
      className={[
        "relative mt-8 h-[136px] w-full overflow-hidden rounded-[6px] border border-dashed",
        isChalk ? "border-chalk-hairline bg-chalk-surface/65" : "border-hairline bg-ink-raised/55",
      ].join(" ")}
    >
      <span
        className={[
          "pointer-events-none absolute top-2.5 right-3 font-mono text-[9.5px] tracking-[0.16em]",
          isChalk ? "text-chalk-muted/70" : "text-grey",
        ].join(" ")}
      >
        TAP TO BOUNCE
      </span>
      {items.map((label, idx) => (
        <button
          key={label}
          ref={(el) => {
            chipRefs.current[idx] = el;
          }}
          type="button"
          onClick={() => toss(idx)}
          style={{
            borderColor: idx % 2 === 0 ? accentColor : undefined,
            opacity: ready ? 1 : 0,
          }}
          className={[
            "absolute top-0 left-0 cursor-pointer select-none rounded-full border px-3.5 py-1.5 font-mono text-[11px] font-semibold tracking-[0.08em] shadow-sm transition-colors",
            isChalk
              ? "border-chalk-hairline bg-chalk text-chalk-ink hover:bg-chalk-ink hover:text-chalk"
              : "border-hairline bg-ink text-bone hover:border-signal hover:text-signal",
          ].join(" ")}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

/**
 * Lightweight Hover Image Warp Frame:
 * Smooth pointer-driven perspective melt & subtle scale/skew warp on hover without heavy WebGL overhead.
 */
export function ImageWarpFrame({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(900px) rotateY(${(nx * 6).toFixed(2)}deg) rotateX(${(-ny * 5).toFixed(2)}deg) scale(1.015)`;
  };

  const onLeave = () => {
    if (ref.current) {
      ref.current.style.transform = "perspective(900px) rotateY(0deg) rotateX(0deg) scale(1)";
    }
  };

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={["transition-transform duration-500 ease-out will-change-transform", className].join(" ")}
    >
      {children}
    </div>
  );
}
