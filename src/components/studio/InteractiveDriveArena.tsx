"use client";

import { useEffect, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";

interface Block {
  char: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  angle: number;
  va: number;
  knocked: boolean;
}

const WORD = ["P", "L", "A", "Y"];

function createBlocks(w: number, h: number): Block[] {
  const spacing = Math.min(72, Math.max(46, w * 0.11));
  const startX = w * 0.62 - ((WORD.length - 1) * spacing) * 0.5;
  const baseY = h * 0.52;
  return WORD.map((char, i) => ({
    char,
    x: startX + i * spacing,
    y: baseY + (i % 2 === 0 ? -12 : 12),
    vx: 0,
    vy: 0,
    angle: 0,
    va: 0,
    knocked: false,
  }));
}

export function InteractiveDriveArena() {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [engaged, setEngaged] = useState(false);
  const [knockedCount, setKnockedCount] = useState(0);
  const resetFlagRef = useRef(false);
  const activeKeyControlRef = useRef(false);

  // Lazy-mount only when approaching viewport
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
      { rootMargin: "200px 0px" }
    );
    io.observe(host);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!engaged) return;
    const canvas = canvasRef.current;
    const host = hostRef.current;
    if (!canvas || !host) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobile = window.innerWidth < 768;
    const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2);

    let w = 640;
    let h = 230;
    let blocks = createBlocks(w, h);
    const car = { x: 110, y: 115, vx: 0, vy: 0, angle: 0, speed: 0 };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = Math.max(260, Math.floor(rect.width));
      h = Math.max(190, Math.floor(rect.height));
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      blocks = createBlocks(w, h);
      car.x = Math.min(110, w * 0.2);
      car.y = h * 0.52;
      car.vx = 0;
      car.vy = 0;
      car.speed = 0;
      car.angle = 0;
    };
    resize();

    const keys = { up: false, down: false, left: false, right: false };
    const pointer = { dragging: false, tx: 0, ty: 0 };

    const onKeyDown = (e: KeyboardEvent) => {
      if (!activeKeyControlRef.current) return;
      if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "w", "a", "s", "d", "W", "A", "S", "D"].includes(e.key)) {
        e.preventDefault();
        if (e.key === "ArrowUp" || e.key === "w" || e.key === "W") keys.up = true;
        if (e.key === "ArrowDown" || e.key === "s" || e.key === "S") keys.down = true;
        if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") keys.left = true;
        if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") keys.right = true;
      }
    };
    const onKeyUp = (e: KeyboardEvent) => {
      if (e.key === "ArrowUp" || e.key === "w" || e.key === "W") keys.up = false;
      if (e.key === "ArrowDown" || e.key === "s" || e.key === "S") keys.down = false;
      if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") keys.left = false;
      if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") keys.right = false;
    };

    const updatePointer = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect();
      pointer.tx = clientX - rect.left;
      pointer.ty = clientY - rect.top;
    };
    const onPointerDown = (e: PointerEvent) => {
      activeKeyControlRef.current = true;
      pointer.dragging = true;
      canvas.setPointerCapture(e.pointerId);
      updatePointer(e.clientX, e.clientY);
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!pointer.dragging) return;
      updatePointer(e.clientX, e.clientY);
    };
    const onPointerUp = () => {
      pointer.dragging = false;
    };

    canvas.addEventListener("pointerdown", onPointerDown);
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerup", onPointerUp);
    canvas.addEventListener("pointercancel", onPointerUp);
    window.addEventListener("keydown", onKeyDown, { passive: false });
    window.addEventListener("keyup", onKeyUp);

    let inView = true;
    const visIo = new IntersectionObserver(
      (entries) => {
        inView = entries.some((e) => e.isIntersecting);
      },
      { threshold: 0.01 }
    );
    visIo.observe(host);

    let raf = 0;
    let lastKnocked = 0;
    const tireMarks: Array<{ x: number; y: number; a: number }> = [];

    const stepAndDraw = () => {
      if (resetFlagRef.current) {
        resetFlagRef.current = false;
        blocks = createBlocks(w, h);
        car.x = Math.min(110, w * 0.2);
        car.y = h * 0.52;
        car.speed = 0;
        car.angle = 0;
        tireMarks.length = 0;
        lastKnocked = 0;
        setKnockedCount(0);
      }

      // Physics update
      if (!reducedMotion) {
        if (pointer.dragging) {
          const dx = pointer.tx - car.x;
          const dy = pointer.ty - car.y;
          const dist = Math.hypot(dx, dy);
          if (dist > 14) {
            const desired = Math.atan2(dy, dx);
            let diff = desired - car.angle;
            while (diff > Math.PI) diff -= Math.PI * 2;
            while (diff < -Math.PI) diff += Math.PI * 2;
            car.angle += diff * 0.14;
            car.speed = Math.min(4.6, car.speed + 0.28);
          } else {
            car.speed *= 0.88;
          }
        } else {
          if (keys.up) car.speed = Math.min(4.8, car.speed + 0.26);
          if (keys.down) car.speed = Math.max(-2.6, car.speed - 0.22);
          const turn = Math.min(1, Math.abs(car.speed) * 0.45 + 0.2);
          if (keys.left) car.angle -= 0.065 * turn * (car.speed >= -0.1 ? 1 : -1);
          if (keys.right) car.angle += 0.065 * turn * (car.speed >= -0.1 ? 1 : -1);
          car.speed *= 0.94;
        }

        car.vx = Math.cos(car.angle) * car.speed;
        car.vy = Math.sin(car.angle) * car.speed;
        car.x += car.vx;
        car.y += car.vy;

        // Contained arena walls
        const pad = 22;
        if (car.x < pad) { car.x = pad; car.speed *= -0.4; }
        if (car.x > w - pad) { car.x = w - pad; car.speed *= -0.4; }
        if (car.y < pad) { car.y = pad; car.speed *= -0.4; }
        if (car.y > h - pad) { car.y = h - pad; car.speed *= -0.4; }

        if (Math.abs(car.speed) > 1.2) {
          tireMarks.push({ x: car.x, y: car.y, a: 0.28 });
          if (tireMarks.length > 55) tireMarks.shift();
        }

        // Collide car with 3D letters
        let knockedNow = 0;
        for (const b of blocks) {
          const dx = b.x - car.x;
          const dy = b.y - car.y;
          const dist = Math.hypot(dx, dy);
          const minDist = 30;
          if (dist < minDist && dist > 0.01) {
            const nx = dx / dist;
            const ny = dy / dist;
            const impulse = Math.max(2.6, Math.abs(car.speed) * 1.45);
            b.vx += nx * impulse + car.vx * 0.5;
            b.vy += ny * impulse + car.vy * 0.5;
            b.va += (nx * car.vy - ny * car.vx) * 0.06 + (Math.random() - 0.5) * 0.14;
            b.knocked = true;
            car.speed *= 0.65;
          }
          b.x += b.vx;
          b.y += b.vy;
          b.angle += b.va;
          b.vx *= 0.92;
          b.vy *= 0.92;
          b.va *= 0.93;

          if (b.x < 24) { b.x = 24; b.vx *= -0.6; }
          if (b.x > w - 24) { b.x = w - 24; b.vx *= -0.6; }
          if (b.y < 24) { b.y = 24; b.vy *= -0.6; }
          if (b.y > h - 24) { b.y = h - 24; b.vy *= -0.6; }
          if (b.knocked) knockedNow++;
        }
        if (knockedNow !== lastKnocked) {
          lastKnocked = knockedNow;
          setKnockedCount(knockedNow);
        }
      }

      // Draw contained obsidian-grid floor
      ctx.fillStyle = "#0b0c10";
      ctx.fillRect(0, 0, w, h);

      ctx.strokeStyle = "rgba(255,255,255,0.045)";
      ctx.lineWidth = 1;
      const step = 32;
      for (let gx = 0; gx < w; gx += step) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, h);
        ctx.stroke();
      }
      for (let gy = 0; gy < h; gy += step) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(w, gy);
        ctx.stroke();
      }

      // Subtle tire trail
      for (const m of tireMarks) {
        m.a *= 0.975;
        ctx.fillStyle = `rgba(224,74,58,${m.a.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(m.x, m.y, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw extruded 3D letters
      for (const b of blocks) {
        ctx.save();
        ctx.translate(b.x, b.y);
        ctx.rotate(b.angle);

        // Ground shadow
        ctx.fillStyle = "rgba(0,0,0,0.45)";
        ctx.fillRect(-16, -12, 36, 36);

        // 3D extrusion depth layers (isometric offset)
        for (let d = 5; d >= 1; d--) {
          ctx.fillStyle = b.knocked ? "#7c2d12" : "#3f1d1b";
          ctx.font = "900 32px system-ui, -apple-system, sans-serif";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(b.char, d * 1.4, d * 1.4);
        }

        // Front lit face
        ctx.fillStyle = b.knocked ? "#f2a93b" : "#f4f1ea";
        ctx.strokeStyle = b.knocked ? "#e04a3a" : "rgba(224,74,58,0.65)";
        ctx.lineWidth = 1.2;
        ctx.font = "900 32px system-ui, -apple-system, sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(b.char, 0, 0);
        ctx.strokeText(b.char, 0, 0);
        ctx.restore();
      }

      // Draw compact SabelaLogic low-poly car
      ctx.save();
      ctx.translate(car.x, car.y);
      ctx.rotate(car.angle);

      // Headlight glow cones
      const beam = ctx.createLinearGradient(14, 0, 74, 0);
      beam.addColorStop(0, "rgba(242,169,59,0.28)");
      beam.addColorStop(1, "rgba(242,169,59,0)");
      ctx.fillStyle = beam;
      ctx.beginPath();
      ctx.moveTo(14, -7);
      ctx.lineTo(74, -22);
      ctx.lineTo(74, 22);
      ctx.lineTo(14, 7);
      ctx.closePath();
      ctx.fill();

      // Car shadow
      ctx.fillStyle = "rgba(0,0,0,0.5)";
      ctx.fillRect(-15, -9, 32, 22);

      // Wheels
      ctx.fillStyle = "#18181b";
      ctx.fillRect(-13, -12, 8, 3);
      ctx.fillRect(6, -12, 8, 3);
      ctx.fillRect(-13, 9, 8, 3);
      ctx.fillRect(6, 9, 8, 3);

      // Chassis
      ctx.fillStyle = "#e04a3a";
      ctx.fillRect(-16, -9, 32, 18);
      // Cabin roof
      ctx.fillStyle = "#111318";
      ctx.fillRect(-7, -6.5, 13, 13);
      // Windshield glint
      ctx.fillStyle = "rgba(244,241,234,0.45)";
      ctx.fillRect(3, -5.5, 3, 11);
      // Tail lights
      ctx.fillStyle = "#f2a93b";
      ctx.fillRect(-16, -7, 2, 4);
      ctx.fillRect(-16, 3, 2, 4);
      ctx.restore();
    };

    if (reducedMotion) {
      stepAndDraw();
    } else {
      const loop = () => {
        if (inView && !document.hidden) stepAndDraw();
        raf = window.requestAnimationFrame(loop);
      };
      raf = window.requestAnimationFrame(loop);
    }

    window.addEventListener("resize", resize);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerup", onPointerUp);
      canvas.removeEventListener("pointercancel", onPointerUp);
      visIo.disconnect();
    };
  }, [engaged]);

  return (
    <div
      ref={hostRef}
      tabIndex={0}
      onFocus={() => {
        activeKeyControlRef.current = true;
      }}
      onBlur={() => {
        activeKeyControlRef.current = false;
      }}
      className="mt-8 overflow-hidden rounded-[8px] border border-hairline bg-[#0b0c10] focus:border-signal focus:outline-none"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline px-4 py-2.5 font-mono text-[10.5px] tracking-[0.12em]">
        <span className="text-bone-dim">
          MINI PLAYGROUND · <span className="text-amber">DRAG ON TOUCH</span> OR{" "}
          <span className="text-signal">CLICK + WASD / ARROWS</span> TO KNOCK THE 3D LETTERS
        </span>
        <div className="flex items-center gap-3">
          <span className="text-grey">
            KNOCKED: <strong className="text-bone">{knockedCount}/{WORD.length}</strong>
          </span>
          <button
            type="button"
            onClick={() => {
              resetFlagRef.current = true;
            }}
            className="inline-flex min-h-[32px] items-center gap-1 rounded-[3px] border border-hairline px-2.5 py-1 text-[10px] text-bone-dim transition-colors hover:border-signal hover:text-bone"
          >
            <RotateCcw className="h-3 w-3" />
            RESET
          </button>
        </div>
      </div>
      <div className="relative h-[210px] w-full sm:h-[230px]">
        {engaged ? (
          <canvas
            ref={canvasRef}
            aria-label="Optional interactive mini car playground"
            className="h-full w-full cursor-grab touch-none active:cursor-grabbing"
          />
        ) : (
          <div className="flex h-full items-center justify-center font-mono text-[11px] text-grey">
            Loading interactive floor…
          </div>
        )}
      </div>
    </div>
  );
}
