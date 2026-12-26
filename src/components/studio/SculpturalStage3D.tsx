"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function ArchitecturalLineSculpture() {
  const groupRef = useRef<THREE.Group | null>(null);
  const innerRef = useRef<THREE.LineSegments | null>(null);
  const ring1Ref = useRef<THREE.LineLoop | null>(null);
  const ring2Ref = useRef<THREE.LineLoop | null>(null);
  const ring3Ref = useRef<THREE.LineLoop | null>(null);

  const geometries = useMemo(() => {
    const outerIco = new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.38, 0));
    const innerOct = new THREE.EdgesGeometry(new THREE.OctahedronGeometry(0.86, 0));
    const innerBox = new THREE.EdgesGeometry(new THREE.BoxGeometry(1.12, 1.12, 1.12));

    const makeRing = (radius: number, segs = 128) => {
      const pts: THREE.Vector3[] = [];
      for (let i = 0; i < segs; i++) {
        const a = (i / segs) * Math.PI * 2;
        pts.push(new THREE.Vector3(Math.cos(a) * radius, Math.sin(a) * radius, 0));
      }
      return new THREE.BufferGeometry().setFromPoints(pts);
    };

    return {
      outerIco,
      innerOct,
      innerBox,
      ringGold: makeRing(1.92),
      ringCrimson: makeRing(2.26),
      ringBone: makeRing(1.64),
    };
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, state.pointer.x * 0.45 + t * 0.14, delta * 2.2);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, state.pointer.y * 0.35 + Math.sin(t * 0.25) * 0.18, delta * 2.2);
    }
    if (innerRef.current) {
      innerRef.current.rotation.y -= delta * 0.32;
      innerRef.current.rotation.z += delta * 0.2;
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z -= delta * 0.24;
      ring1Ref.current.rotation.x = Math.PI / 3 + Math.sin(t * 0.3) * 0.15;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.y -= delta * 0.16;
      ring2Ref.current.rotation.z += delta * 0.14;
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.x += delta * 0.18;
    }
  });

  return (
    <group ref={groupRef}>
      <lineSegments geometry={geometries.outerIco}>
        <lineBasicMaterial color="#f2efe9" transparent opacity={0.42} />
      </lineSegments>
      <lineSegments geometry={geometries.innerBox} rotation={[0.4, 0.7, 0.2]}>
        <lineBasicMaterial color="#f2a93b" transparent opacity={0.55} />
      </lineSegments>
      <lineSegments ref={innerRef} geometry={geometries.innerOct}>
        <lineBasicMaterial color="#e04a3a" transparent opacity={0.85} />
      </lineSegments>

      <lineLoop ref={ring1Ref} geometry={geometries.ringGold} rotation={[Math.PI / 3, 0.25, 0]}>
        <lineBasicMaterial color="#f2a93b" transparent opacity={0.78} />
      </lineLoop>
      <lineLoop ref={ring2Ref} geometry={geometries.ringCrimson} rotation={[-Math.PI / 4, 0.55, 0.35]}>
        <lineBasicMaterial color="#e04a3a" transparent opacity={0.82} />
      </lineLoop>
      <lineLoop ref={ring3Ref} geometry={geometries.ringBone} rotation={[Math.PI / 2, 0.1, 0.8]}>
        <lineBasicMaterial color="#f2efe9" transparent opacity={0.22} />
      </lineLoop>
    </group>
  );
}

export function SculpturalStage3D() {
  return (
    <div className="relative h-[320px] w-full sm:h-[380px] lg:h-[430px]" data-cursor="interactive">
      <Canvas camera={{ position: [0, 0, 5.4], fov: 42 }} dpr={[1, 1.75]} gl={{ antialias: true, alpha: true }}>
        <ArchitecturalLineSculpture />
      </Canvas>
    </div>
  );
}
