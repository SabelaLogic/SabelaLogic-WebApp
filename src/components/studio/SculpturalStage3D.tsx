"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";

function StudioSculpture() {
  const knotRef = useRef<THREE.Mesh | null>(null);
  const ringRef = useRef<THREE.Mesh | null>(null);
  const outerRef = useRef<THREE.Mesh | null>(null);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (knotRef.current) {
      knotRef.current.rotation.x = THREE.MathUtils.lerp(knotRef.current.rotation.x, state.pointer.y * 0.45 + t * 0.18, delta * 2.2);
      knotRef.current.rotation.y = THREE.MathUtils.lerp(knotRef.current.rotation.y, state.pointer.x * 0.55 + t * 0.24, delta * 2.2);
    }
    // Counter-rotating orbital rings for complementary opposing speed & direction
    if (ringRef.current) {
      ringRef.current.rotation.z -= delta * 0.28;
      ringRef.current.rotation.x = Math.sin(t * 0.35) * 0.4;
    }
    if (outerRef.current) {
      outerRef.current.rotation.y -= delta * 0.16;
      outerRef.current.rotation.z += delta * 0.12;
    }
  });

  return (
    <group>
      <Float speed={1.6} rotationIntensity={0.35} floatIntensity={0.55}>
        <mesh ref={knotRef} scale={1.15}>
          <torusKnotGeometry args={[0.92, 0.28, 180, 32]} />
          <MeshDistortMaterial
            color="#3a332e"
            emissive="#661d14"
            emissiveIntensity={0.7}
            metalness={0.88}
            roughness={0.13}
            distort={0.16}
            speed={1.8}
          />
        </mesh>
      </Float>

      <mesh ref={ringRef} rotation={[Math.PI / 3, 0.2, 0]}>
        <torusGeometry args={[1.85, 0.015, 16, 120]} />
        <meshStandardMaterial color="#f2a93b" emissive="#f2a93b" emissiveIntensity={0.45} metalness={0.9} roughness={0.2} />
      </mesh>

      <mesh ref={outerRef} rotation={[-Math.PI / 4, 0.5, 0.4]}>
        <torusGeometry args={[2.22, 0.01, 16, 120]} />
        <meshStandardMaterial color="#e04a3a" emissive="#e04a3a" emissiveIntensity={0.5} metalness={0.85} roughness={0.25} />
      </mesh>
    </group>
  );
}

export function SculpturalStage3D() {
  return (
    <div className="relative h-[320px] w-full sm:h-[380px] lg:h-[430px]" data-cursor="interactive">
      <Canvas camera={{ position: [0, 0, 5.4], fov: 42 }} dpr={[1, 1.75]} gl={{ antialias: true, alpha: true }}>
        <ambientLight intensity={0.45} color="#f4efe6" />
        <directionalLight position={[4, 5, 4]} intensity={2.1} color="#f2a93b" />
        <pointLight position={[-4, -3, 3]} intensity={2.6} color="#e04a3a" />
        <pointLight position={[0, 4, -2]} intensity={1.4} color="#f2efe9" />
        <StudioSculpture />
      </Canvas>
    </div>
  );
}
