"use client";

import { useEffect, useRef, useState } from "react";

const AUDIO_SRC = "/media/sabela-ambient.mp3";

// Mounted once in the root layout so playback survives client-side navigation.
// Zero bytes are fetched on page load — audio is only created when the visitor
// explicitly clicks to turn it on.
export function AmbientAudio() {
  const [audioOn, setAudioOn] = useState(false);
  const [onAdminHost, setOnAdminHost] = useState(false);
  useEffect(() => {
    setOnAdminHost(window.location.hostname === "admin.sabelalogic.co.za");
  }, []);
  const [level, setLevel] = useState(0);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const levelRef = useRef(0);
  const idleRef = useRef(0);

  useEffect(() => {
    if (!audioOn) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    const base = 0.16;
    const peak = 0.48;
    let lastX: number | null = null;
    let lastY: number | null = null;
    let lastT = 0;

    const move = (ev: PointerEvent) => {
      if (ev.pointerType !== "mouse") return;
      const now = performance.now();
      if (lastX !== null && lastY !== null) {
        const d = Math.hypot(ev.clientX - lastX, ev.clientY - lastY);
        const dt = Math.max(now - lastT, 16);
        const v = Math.min((d / dt) * 20, 1);
        levelRef.current = levelRef.current * 0.72 + v * 0.28;
      }
      lastX = ev.clientX;
      lastY = ev.clientY;
      lastT = now;
      idleRef.current = now;
    };

    window.addEventListener("pointermove", move, { passive: true });
    const raf = window.setInterval(() => {
      if (performance.now() - idleRef.current > 260) levelRef.current *= 0.86;
      const lv = levelRef.current;
      const audio = audioRef.current;
      if (audio && !audio.paused) {
        audio.volume = Math.min(base + lv * (peak - base), 1);
      }
      setLevel((prev) => (Math.abs(lv - prev) > 0.045 ? lv : prev));
    }, 100);

    return () => {
      window.clearInterval(raf);
      window.removeEventListener("pointermove", move);
    };
  }, [audioOn]);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = "";
        audioRef.current = null;
      }
    };
  }, []);

  const toggleAudio = () => {
    let audio = audioRef.current;
    if (!audio) {
      audio = new Audio(AUDIO_SRC);
      audio.loop = true;
      audio.preload = "none";
      audio.volume = 0.22;
      audioRef.current = audio;
    }

    if (audio.paused) {
      audio
        .play()
        .then(() => setAudioOn(true))
        .catch(() => {});
    } else {
      audio.pause();
      setAudioOn(false);
    }
  };

  const bar = (base: number, mult: number) => (audioOn ? base + level * mult : 2).toFixed(1) + "px";

  if (onAdminHost) return null;

  return (
    <button
      type="button"
      onClick={toggleAudio}
      title={audioOn ? "Mute ambient audio" : "Play ambient audio"}
      aria-label={audioOn ? "Mute ambient audio" : "Play ambient audio"}
      aria-pressed={audioOn}
      className="sl-widget-hover fixed right-3 bottom-3 z-[60] flex h-11 select-none items-center gap-2 rounded-[2px] border border-hairline bg-ink/88 px-3 backdrop-blur-[12px] sm:right-3.5 sm:bottom-3.5 sm:h-auto sm:gap-[11px] sm:px-3.5 sm:py-[9px]"
    >
      <span
        className="h-[7px] w-[7px] rounded-full"
        style={{
          background: audioOn ? "#e04a3a" : "#5a554f",
          animation: audioOn ? "sl-pulse 2.4s ease-out infinite" : "none",
        }}
      />
      <span className="hidden font-mono text-[10.5px] tracking-[0.14em] text-bone-bright sm:inline">
        {audioOn ? "STUDIO AUDIO: ON" : "STUDIO AUDIO: PLAY"}
      </span>
      <span className="flex h-[13px] items-end gap-[2.5px]" aria-hidden="true">
        <span className="w-[2px] bg-signal transition-[height] duration-75" style={{ height: bar(3, 8) }} />
        <span className="w-[2px] bg-amber transition-[height] duration-75" style={{ height: bar(5, 7) }} />
        <span className="w-[2px] bg-signal transition-[height] duration-75" style={{ height: bar(4, 9) }} />
        <span className="w-[2px] bg-bone-dim transition-[height] duration-75" style={{ height: bar(2, 6) }} />
      </span>
    </button>
  );
}
