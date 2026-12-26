"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function WireframeCadLattice() {
  const outerRef = useRef<THREE.LineSegments | null>(null);
  const midRef = useRef<THREE.LineSegments | null>(null);
  const coreRef = useRef<THREE.LineSegments | null>(null);

  const geos = useMemo(() => ({
    outer: new THREE.EdgesGeometry(new THREE.BoxGeometry(2.05, 2.05, 2.05)),
    mid: new THREE.EdgesGeometry(new THREE.OctahedronGeometry(1.48, 0)),
    core: new THREE.EdgesGeometry(new THREE.TetrahedronGeometry(0.95, 0)),
  }), []);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (outerRef.current) {
      outerRef.current.rotation.y += delta * 0.16;
      outerRef.current.rotation.x = Math.sin(t * 0.3) * 0.25 + state.pointer.y * 0.2;
    }
    if (midRef.current) {
      midRef.current.rotation.y -= delta * 0.28;
      midRef.current.rotation.z += delta * 0.18;
    }
    if (coreRef.current) {
      coreRef.current.rotation.x += delta * 0.36;
      coreRef.current.rotation.y += delta * 0.24;
    }
  });

  return (
    <group>
      <lineSegments ref={outerRef} geometry={geos.outer}>
        <lineBasicMaterial color="#f2efe9" transparent opacity={0.34} />
      </lineSegments>
      <lineSegments ref={midRef} geometry={geos.mid}>
        <lineBasicMaterial color="#f2a93b" transparent opacity={0.78} />
      </lineSegments>
      <lineSegments ref={coreRef} geometry={geos.core}>
        <lineBasicMaterial color="#34d399" transparent opacity={0.85} />
      </lineSegments>
    </group>
  );
}

export function CrystalArtifact3D() {
  return (
    <div className="relative h-[280px] w-full sm:h-[340px]" data-cursor="interactive">
      <Canvas camera={{ position: [0, 0, 5.2], fov: 40 }} dpr={[1, 1.75]} gl={{ antialias: true, alpha: true }}>
        <WireframeCadLattice />
      </Canvas>
    </div>
  );
}
