"use client";

import { Suspense, useEffect, useRef } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";

const SIGNAL = "#e04a3a";
const AMBER = "#f2a93b";
const BONE = "#f2efe9";
const COOL = "#8ab4f8";

function useScrollProgress(sectionRef: React.RefObject<HTMLElement | null>) {
  const progressRef = useRef(0);
  const targetRef = useRef(0);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = rect.height - window.innerHeight;
      const raw = scrollable > 0 ? -rect.top / scrollable : 0;
      targetRef.current = Math.min(Math.max(raw, 0), 1);
      if (reduceMotion) progressRef.current = targetRef.current;
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [sectionRef]);

  return { progressRef, targetRef };
}

const BLOCKS = [
  { start: [-2.4, 1.45, -1.1], end: [-0.26, 0.2, -0.34], color: SIGNAL, size: 0.34 },
  { start: [2.2, -1.45, -0.8], end: [0.24, -0.16, -0.3], color: AMBER, size: 0.3 },
  { start: [-1.9, -1.6, 0.5], end: [-0.18, -0.24, -0.38], color: BONE, size: 0.26 },
  { start: [2.0, 1.65, -1.4], end: [0.2, 0.24, -0.32], color: SIGNAL, size: 0.28 },
  { start: [-2.6, -0.45, 1.0], end: [-0.28, -0.02, -0.42], color: AMBER, size: 0.22 },
  { start: [2.4, 0.35, 1.1], end: [0.28, 0.02, -0.36], color: BONE, size: 0.24 },
  { start: [0, 2.2, -1.8], end: [0, 0.34, -0.4], color: SIGNAL, size: 0.22 },
] as const;

function Block({
  progressRef,
  start,
  end,
  color,
  size,
  seed,
}: {
  progressRef: React.RefObject<number>;
  start: readonly [number, number, number];
  end: readonly [number, number, number];
  color: string;
  size: number;
  seed: number;
}) {
  const mesh = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    if (!mesh.current) return;
    const p = progressRef.current;
    const eased = p * p * (3 - 2 * p);
    mesh.current.position.set(
      THREE.MathUtils.lerp(start[0], end[0], eased),
      THREE.MathUtils.lerp(start[1], end[1], eased),
      THREE.MathUtils.lerp(start[2], end[2], eased),
    );
    const spin = THREE.MathUtils.lerp(1, 0.06, eased);
    mesh.current.rotation.x += delta * (0.45 + seed * 0.3) * spin;
    mesh.current.rotation.y += delta * (0.35 + seed * 0.4) * spin;
  });
  return (
    <mesh ref={mesh} position={start}>
      <boxGeometry args={[size, size, size]} />
      <meshStandardMaterial color={color} roughness={0.28} metalness={0.25} />
    </mesh>
  );
}

function ArchitecturalFrames({ progressRef }: { progressRef: React.RefObject<number> }) {
  const ringRef = useRef<THREE.Mesh>(null);
  const glassLeftRef = useRef<THREE.Mesh>(null);
  const glassRightRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const p = progressRef.current;
    const eased = p * p * (3 - 2 * p);
    const t = state.clock.elapsedTime;

    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.14;
      ringRef.current.rotation.x = THREE.MathUtils.lerp(1.05, 0.42, eased);
      ringRef.current.rotation.y = Math.sin(t * 0.45) * 0.18;
      const s = THREE.MathUtils.lerp(1.38, 1.0, eased);
      ringRef.current.scale.setScalar(s);
    }

    if (glassLeftRef.current) {
      glassLeftRef.current.position.set(
        THREE.MathUtils.lerp(-2.0, -1.15, eased),
        THREE.MathUtils.lerp(-0.9, -0.35, eased) + Math.sin(t * 0.8) * 0.05,
        THREE.MathUtils.lerp(-1.2, -0.55, eased),
      );
      glassLeftRef.current.rotation.y = THREE.MathUtils.lerp(0.6, 0.28, eased);
    }

    if (glassRightRef.current) {
      glassRightRef.current.position.set(
        THREE.MathUtils.lerp(2.1, 1.18, eased),
        THREE.MathUtils.lerp(0.95, 0.36, eased) + Math.cos(t * 0.7) * 0.05,
        THREE.MathUtils.lerp(-1.1, -0.48, eased),
      );
      glassRightRef.current.rotation.y = THREE.MathUtils.lerp(-0.6, -0.3, eased);
    }
  });

  return (
    <>
      {/* Orbiting precision ring */}
      <mesh ref={ringRef} position={[0, 0, -0.25]}>
        <torusGeometry args={[1.55, 0.012, 16, 96]} />
        <meshStandardMaterial
          color={SIGNAL}
          emissive={SIGNAL}
          emissiveIntensity={0.45}
          roughness={0.3}
          metalness={0.6}
          transparent
          opacity={0.72}
        />
      </mesh>

      {/* Floating glass/wireframe interface planes */}
      <mesh ref={glassLeftRef}>
        <planeGeometry args={[1.15, 0.72]} />
        <meshStandardMaterial
          color={BONE}
          wireframe
          transparent
          opacity={0.18}
          roughness={0.4}
        />
      </mesh>

      <mesh ref={glassRightRef}>
        <planeGeometry args={[0.92, 1.18]} />
        <meshStandardMaterial
          color={AMBER}
          wireframe
          transparent
          opacity={0.2}
          roughness={0.4}
        />
      </mesh>
    </>
  );
}

function LogoPlane({ progressRef }: { progressRef: React.RefObject<number> }) {
  const texture = useTexture("/brand/monogram.png");
  const group = useRef<THREE.Group>(null);
  const aspect = 334 / 520;
  const height = 1.95;

  useFrame((_, delta) => {
    if (!group.current) return;
    const p = progressRef.current;
    group.current.rotation.y += delta * 0.14;
    group.current.rotation.y += (p - 0.5) * delta * 0.35;
    group.current.position.z = THREE.MathUtils.lerp(-0.35, 0.55, p);
  });

  return (
    <group ref={group} position={[0, 0, 0.2]}>
      <mesh>
        <planeGeometry args={[height * aspect, height]} />
        <meshStandardMaterial map={texture} transparent side={THREE.DoubleSide} roughness={0.45} />
      </mesh>
    </group>
  );
}

function Lights() {
  return (
    <>
      <ambientLight intensity={0.65} />
      <pointLight position={[4, 3, 4]} intensity={42} color={SIGNAL} />
      <pointLight position={[-4, -2, 3]} intensity={32} color={AMBER} />
      <pointLight position={[0, 3, -2]} intensity={18} color={COOL} />
      <directionalLight position={[0, 4, 5]} intensity={0.7} color={BONE} />
    </>
  );
}

export function BrandScene({ sectionRef }: { sectionRef: React.RefObject<HTMLElement | null> }) {
  const { progressRef, targetRef } = useScrollProgress(sectionRef);
  const { viewport } = useThree();
  const stageGroup = useRef<THREE.Group>(null);

  // Offset monolith to the right on desktop so it NEVER collides with the left editorial copy,
  // and place it cleanly in the lower half on narrow mobile screens.
  const isDesktop = viewport.width >= 5.2;
  const offsetX = isDesktop ? Math.min(viewport.width * 0.22, 1.85) : 0;
  const offsetY = isDesktop ? 0 : -0.78;
  const scale = isDesktop ? 1 : 0.82;

  useFrame((state) => {
    progressRef.current = THREE.MathUtils.lerp(progressRef.current, targetRef.current, 0.09);
    if (stageGroup.current) {
      const mx = state.pointer.x * 0.14;
      const my = state.pointer.y * 0.1;
      stageGroup.current.rotation.y = THREE.MathUtils.lerp(stageGroup.current.rotation.y, mx, 0.06);
      stageGroup.current.rotation.x = THREE.MathUtils.lerp(stageGroup.current.rotation.x, -my, 0.06);
    }
  });

  return (
    <>
      <fog attach="fog" args={["#080807", 5.8, 13.5]} />
      <Lights />
      <group ref={stageGroup} position={[offsetX, offsetY, 0]} scale={scale}>
        <Suspense fallback={null}>
          <ArchitecturalFrames progressRef={progressRef} />
          {BLOCKS.map((b, i) => (
            <Block
              key={i}
              progressRef={progressRef}
              start={b.start}
              end={b.end}
              color={b.color}
              size={b.size}
              seed={i / BLOCKS.length}
            />
          ))}
          <LogoPlane progressRef={progressRef} />
        </Suspense>
      </group>
    </>
  );
}

export function BrandCanvas({ sectionRef }: { sectionRef: React.RefObject<HTMLElement | null> }) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      gl={{ alpha: true, antialias: true }}
      camera={{ position: [0, 0, 6.2], fov: 42 }}
      style={{ position: "absolute", inset: 0 }}
    >
      <BrandScene sectionRef={sectionRef} />
    </Canvas>
  );
}
