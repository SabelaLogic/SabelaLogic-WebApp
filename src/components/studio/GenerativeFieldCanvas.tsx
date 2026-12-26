"use client";

import { useEffect, useRef } from "react";

export function GenerativeFieldCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let mouseX = 0;
    let mouseY = 0;
    let smoothX = 0;
    let smoothY = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (smoothX === 0 && smoothY === 0) {
        smoothX = w * 0.65;
        smoothY = h * 0.45;
        mouseX = smoothX;
        mouseY = smoothY;
      }
    };
    resize();

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (e.clientY >= rect.top && e.clientY <= rect.bottom) {
        mouseX = e.clientX - rect.left;
        mouseY = e.clientY - rect.top;
      }
    };

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });

    let rafId = 0;
    let tick = 0;
    const draw = () => {
      tick += 0.012;
      smoothX += (mouseX - smoothX) * 0.065;
      smoothY += (mouseY - smoothY) * 0.065;

      ctx.clearRect(0, 0, w, h);

      // Interactive pointer-reactive concentric rings
      const grad = ctx.createRadialGradient(smoothX, smoothY, 8, smoothX, smoothY, 210);
      grad.addColorStop(0, "rgba(224, 74, 58, 0.14)");
      grad.addColorStop(0.55, "rgba(242, 169, 59, 0.06)");
      grad.addColorStop(1, "rgba(8, 8, 7, 0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(smoothX, smoothY, 210, 0, Math.PI * 2);
      ctx.fill();

      // Orbiting fine geometric nodes
      for (let i = 0; i < 3; i++) {
        const r = 64 + i * 48 + Math.sin(tick + i) * 8;
        ctx.strokeStyle = i === 0 ? "rgba(224, 74, 58, 0.22)" : "rgba(242, 239, 233, 0.075)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(smoothX, smoothY, r, tick * (i % 2 === 0 ? 0.6 : -0.45), tick * (i % 2 === 0 ? 0.6 : -0.45) + Math.PI * 1.35);
        ctx.stroke();
      }

      if (!reduceMotion) {
        rafId = requestAnimationFrame(draw);
      }
    };
    draw();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-90"
    />
  );
}
