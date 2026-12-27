"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";

type ThreeModule = typeof import("three");

interface LetterBody {
  group: import("three").Group;
  homeX: number;
  homeZ: number;
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  rx: number;
  ry: number;
  rz: number;
  vrx: number;
  vry: number;
  vrz: number;
  knocked: boolean;
}

// Clean architectural 3D block letter recipes (bars in [cx, cy, w, h] normalized around 0,0)
const LETTER_GLYPHS: Record<string, [number, number, number, number][]> = {
  S: [
    [0, 0.85, 1.05, 0.26],
    [-0.39, 0.44, 0.27, 0.56],
    [0, 0.02, 1.05, 0.26],
    [0.39, -0.4, 0.27, 0.56],
    [0, -0.82, 1.05, 0.26],
  ],
  A: [
    [0, 0.85, 0.92, 0.26],
    [-0.4, 0, 0.27, 1.92],
    [0.4, 0, 0.27, 1.92],
    [0, -0.04, 0.82, 0.25],
  ],
  B: [
    [-0.4, 0, 0.28, 1.92],
    [0.02, 0.84, 0.86, 0.25],
    [0.02, 0.02, 0.84, 0.24],
    [0.02, -0.84, 0.86, 0.25],
    [0.4, 0.43, 0.26, 0.62],
    [0.42, -0.41, 0.26, 0.64],
  ],
  E: [
    [-0.4, 0, 0.28, 1.92],
    [0.05, 0.84, 0.95, 0.25],
    [-0.02, 0.02, 0.8, 0.24],
    [0.05, -0.84, 0.95, 0.25],
  ],
  L: [
    [-0.38, 0, 0.28, 1.92],
    [0.06, -0.84, 0.96, 0.26],
  ],
};

const WORD = ["S", "A", "B", "E", "L", "A"] as const;

export function InteractiveDriveArena() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mountRef = useRef<HTMLDivElement>(null);
  const [knockedCount, setKnockedCount] = useState(0);
  const [ready, setReady] = useState(false);
  const [focused, setFocused] = useState(false);

  // Shared live input state (keyboard + touch pad)
  const inputRef = useRef({
    up: false,
    down: false,
    left: false,
    right: false,
    joyX: 0,
    joyY: 0,
    joyActive: false,
    resetRequested: false,
  });

  const handleReset = useCallback(() => {
    inputRef.current.resetRequested = true;
    setKnockedCount(0);
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    const mount = mountRef.current;
    if (!container || !mount) return;

    let cancelled = false;
    let cleanupScene: (() => void) | null = null;
    let loaded = false;

    const initThreeScene = async () => {
      if (loaded || cancelled) return;
      loaded = true;

      let THREE: ThreeModule;
      try {
        THREE = await import("three");
      } catch {
        return;
      }
      if (cancelled || !mount) return;

      const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
      const mobile = window.innerWidth < 768;

      let renderer: import("three").WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({
          antialias: !mobile,
          alpha: false,
          powerPreference: "high-performance",
        });
      } catch {
        return;
      }

      const dpr = Math.min(window.devicePixelRatio || 1, mobile ? 1.25 : 1.5);
      renderer.setPixelRatio(dpr);
      renderer.setClearColor(0x090b10, 1);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.18;
      mount.innerHTML = "";
      mount.appendChild(renderer.domElement);
      renderer.domElement.style.width = "100%";
      renderer.domElement.style.height = "100%";
      renderer.domElement.style.display = "block";

      const scene = new THREE.Scene();
      scene.fog = new THREE.FogExp2(0x090b10, 0.026);

      const camera = new THREE.PerspectiveCamera(40, 16 / 9, 0.1, 100);
      camera.position.set(0, 10.5, 13.8);
      camera.lookAt(0.5, 0.4, 0);

      // Studio lighting (crisp architectural highlights, zero shiny balloon look)
      const hemi = new THREE.HemisphereLight(0xcbd5f5, 0x181316, 1.15);
      scene.add(hemi);

      const keyLight = new THREE.DirectionalLight(0xfff4e6, 1.85);
      keyLight.position.set(9, 16, 10);
      scene.add(keyLight);

      const rimLight = new THREE.DirectionalLight(0xe04a3a, 1.2);
      rimLight.position.set(-12, 8, -8);
      scene.add(rimLight);

      const accentLight = new THREE.PointLight(0xf2a93b, 2.2, 24);
      accentLight.position.set(4, 4.5, 3);
      scene.add(accentLight);

      // Arena Floor + subtle glowing architectural track lines
      const ARENA_W = 20;
      const ARENA_D = 11.5;

      const floorGeo = new THREE.PlaneGeometry(ARENA_W + 10, ARENA_D + 10);
      const floorMat = new THREE.MeshStandardMaterial({
        color: 0x0d1017,
        roughness: 0.88,
        metalness: 0.15,
      });
      const floor = new THREE.Mesh(floorGeo, floorMat);
      floor.rotation.x = -Math.PI / 2;
      scene.add(floor);

      const grid = new THREE.GridHelper(24, 24, 0x2f3545, 0x191e2a);
      grid.position.y = 0.015;
      scene.add(grid);

      // Track border kerbs (signal crimson & amber accents)
      const borderMat = new THREE.MeshStandardMaterial({
        color: 0x1d2230,
        roughness: 0.7,
        metalness: 0.3,
      });
      const kerbRed = new THREE.MeshStandardMaterial({
        color: 0xe04a3a,
        emissive: 0x5c140e,
        roughness: 0.6,
      });
      const kerbAmber = new THREE.MeshStandardMaterial({
        color: 0xf2a93b,
        emissive: 0x4d3006,
        roughness: 0.6,
      });

      const addBarrier = (x: number, z: number, bw: number, bd: number, mat: import("three").Material) => {
        const m = new THREE.Mesh(new THREE.BoxGeometry(bw, 0.24, bd), mat);
        m.position.set(x, 0.12, z);
        scene.add(m);
      };
      addBarrier(0, -ARENA_D / 2, ARENA_W, 0.28, borderMat);
      addBarrier(0, ARENA_D / 2, ARENA_W, 0.28, borderMat);
      addBarrier(-ARENA_W / 2, 0, 0.28, ARENA_D, borderMat);
      addBarrier(ARENA_W / 2, 0, 0.28, ARENA_D, borderMat);

      // Corner glowing kerbs
      for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
          addBarrier(sx * (ARENA_W / 2 - 1.4), sz * (ARENA_D / 2 - 0.16), 2.4, 0.34, kerbRed);
          addBarrier(sx * (ARENA_W / 2 - 0.16), sz * (ARENA_D / 2 - 1.2), 0.34, 2.0, kerbAmber);
        }
      }

      // Build Proper 3D Rally / GT Car
      const carGroup = new THREE.Group();
      const bodyMat = new THREE.MeshStandardMaterial({
        color: 0xe04a3a,
        roughness: 0.42,
        metalness: 0.32,
      });
      const darkTrimMat = new THREE.MeshStandardMaterial({
        color: 0x161922,
        roughness: 0.65,
        metalness: 0.4,
      });
      const glassMat = new THREE.MeshStandardMaterial({
        color: 0x1d2738,
        roughness: 0.2,
        metalness: 0.75,
      });
      const wheelMat = new THREE.MeshStandardMaterial({ color: 0x12141a, roughness: 0.9 });
      const rimMat = new THREE.MeshStandardMaterial({ color: 0xf2a93b, roughness: 0.35, metalness: 0.7 });
      const headMat = new THREE.MeshBasicMaterial({ color: 0xfff6dc });
      const tailMat = new THREE.MeshBasicMaterial({ color: 0xff3b2f });

      // Contact shadow disc under car
      const carShadow = new THREE.Mesh(
        new THREE.PlaneGeometry(2.6, 1.5),
        new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.5 })
      );
      carShadow.rotation.x = -Math.PI / 2;
      carShadow.position.y = 0.025;
      carGroup.add(carShadow);

      // Lower chassis & front splitter
      const splitter = new THREE.Mesh(new THREE.BoxGeometry(2.26, 0.16, 1.18), darkTrimMat);
      splitter.position.set(0.02, 0.24, 0);
      carGroup.add(splitter);

      // Main sculpted body
      const mainBody = new THREE.Mesh(new THREE.BoxGeometry(2.12, 0.36, 1.12), bodyMat);
      mainBody.position.set(0, 0.46, 0);
      carGroup.add(mainBody);

      // Sloped hood stripe
      const hoodAccent = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.06, 0.44), darkTrimMat);
      hoodAccent.position.set(0.55, 0.65, 0);
      carGroup.add(hoodAccent);

      // Cabin canopy
      const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.02, 0.34, 0.94), glassMat);
      cabin.position.set(-0.14, 0.78, 0);
      carGroup.add(cabin);

      // Roof cap
      const roof = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.07, 0.9), bodyMat);
      roof.position.set(-0.16, 0.96, 0);
      carGroup.add(roof);

      // Rear wing spoiler
      const wingBlade = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.06, 1.14), darkTrimMat);
      wingBlade.position.set(-0.98, 0.86, 0);
      carGroup.add(wingBlade);
      for (const wz of [-0.36, 0.36]) {
        const strut = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.26, 0.06), darkTrimMat);
        strut.position.set(-0.95, 0.72, wz);
        carGroup.add(strut);
      }

      // Headlights + visible glowing headlight beam cones on floor
      const beamMat = new THREE.MeshBasicMaterial({
        color: 0xffefc2,
        transparent: true,
        opacity: 0.14,
        depthWrite: false,
      });
      for (const lz of [-0.36, 0.36]) {
        const hl = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.11, 0.22), headMat);
        hl.position.set(1.07, 0.47, lz);
        carGroup.add(hl);

        const tl = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.1, 0.24), tailMat);
        tl.position.set(-1.07, 0.49, lz);
        carGroup.add(tl);

        const beam = new THREE.Mesh(new THREE.ConeGeometry(0.7, 3.6, 14, 1, true), beamMat);
        beam.rotation.z = Math.PI / 2;
        beam.position.set(2.85, 0.26, lz * 1.15);
        carGroup.add(beam);
      }

      // Car local headlight glow point light
      const carLight = new THREE.PointLight(0xffebc2, 2.2, 8);
      carLight.position.set(1.9, 0.65, 0);
      carGroup.add(carLight);

      // 4 Wheels (front pair steer, all 4 spin)
      const wheels: import("three").Group[] = [];
      const frontWheelPivots: import("three").Group[] = [];
      const wheelPositions: [number, number, boolean][] = [
        [0.66, 0.62, true],
        [0.66, -0.62, true],
        [-0.68, 0.62, false],
        [-0.68, -0.62, false],
      ];
      const tireGeo = new THREE.CylinderGeometry(0.24, 0.24, 0.2, 16);
      tireGeo.rotateX(Math.PI / 2);
      const rimGeo = new THREE.CylinderGeometry(0.13, 0.13, 0.215, 10);
      rimGeo.rotateX(Math.PI / 2);

      for (const [wx, wz, isFront] of wheelPositions) {
        const pivot = new THREE.Group();
        pivot.position.set(wx, 0.24, wz);
        const wheelSpin = new THREE.Group();
        wheelSpin.add(new THREE.Mesh(tireGeo, wheelMat));
        wheelSpin.add(new THREE.Mesh(rimGeo, rimMat));
        pivot.add(wheelSpin);
        carGroup.add(pivot);
        wheels.push(wheelSpin);
        if (isFront) frontWheelPivots.push(pivot);
      }

      scene.add(carGroup);

      // Build Real 3D Architectural Block Letters: S A B E L A
      const letterFrontMat = new THREE.MeshStandardMaterial({
        color: 0xf4f1ea,
        roughness: 0.45,
        metalness: 0.1,
      });
      const letterSideMat = new THREE.MeshStandardMaterial({
        color: 0xe04a3a,
        roughness: 0.55,
        metalness: 0.2,
      });
      const letterShadowGeo = new THREE.CircleGeometry(0.75, 16);
      const letterShadowMat = new THREE.MeshBasicMaterial({
        color: 0x000000,
        transparent: true,
        opacity: 0.42,
      });

      const letters: LetterBody[] = [];
      const letterSpacing = 1.65;
      const startX = -0.35;

      WORD.forEach((char, idx) => {
        const g = new THREE.Group();
        const bars = LETTER_GLYPHS[char] || LETTER_GLYPHS.A;
        for (const [bx, by, bw, bh] of bars) {
          // Main bone-white front 3D block
          const front = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, 0.42), letterFrontMat);
          front.position.set(bx, by + 1.0, 0.04);
          g.add(front);
          // Signal-red rear bevel extrusion
          const back = new THREE.Mesh(new THREE.BoxGeometry(bw * 1.04, bh * 1.04, 0.34), letterSideMat);
          back.position.set(bx, by + 1.0, -0.14);
          g.add(back);
        }
        const sh = new THREE.Mesh(letterShadowGeo, letterShadowMat);
        sh.rotation.x = -Math.PI / 2;
        sh.position.y = 0.02;
        g.add(sh);

        const hx = startX + idx * letterSpacing;
        const hz = (idx % 2 === 0 ? -0.35 : 0.45);
        g.position.set(hx, 0, hz);
        scene.add(g);

        letters.push({
          group: g,
          homeX: hx,
          homeZ: hz,
          x: hx,
          y: 0,
          z: hz,
          vx: 0,
          vy: 0,
          vz: 0,
          rx: 0,
          ry: 0,
          rz: 0,
          vrx: 0,
          vry: 0,
          vrz: 0,
          knocked: false,
        });
      });

      // Car physics state
      const car = {
        x: -6.2,
        z: 0.45,
        angle: -0.06,
        speed: 0,
        steer: 0,
      };

      const resetArena = () => {
        car.x = -6.2;
        car.z = 0.45;
        car.angle = -0.06;
        car.speed = 0;
        car.steer = 0;
        for (const l of letters) {
          l.x = l.homeX;
          l.y = 0;
          l.z = l.homeZ;
          l.vx = 0;
          l.vy = 0;
          l.vz = 0;
          l.rx = 0;
          l.ry = 0;
          l.rz = 0;
          l.vrx = 0;
          l.vry = 0;
          l.vrz = 0;
          l.knocked = false;
          l.group.position.set(l.x, 0, l.z);
          l.group.rotation.set(0, 0, 0);
        }
        setKnockedCount(0);
      };

      // Narrow (phone) framing: pull the studio camera back along its view
      // direction until the whole car and all six SABELA letters fit.
      let narrowFrame = false;
      let framePull = 1;
      const baseDir = new THREE.Vector3(0 - 0.5, 10.5 - 0.4, 13.8 - 0);
      const baseDist = baseDir.length();
      baseDir.normalize();
      const resize = () => {
        const rect = mount.getBoundingClientRect();
        const rw = Math.max(1, rect.width);
        const rh = Math.max(1, rect.height);
        camera.aspect = rw / rh;
        narrowFrame = rw < 640 || camera.aspect < 1.25;
        if (narrowFrame) {
          camera.fov = 46;
          const neededWidth = 23.5; // car rear (~-7.5) to last letter (~8.7) plus margin
          const halfTan = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
          const visibleWidth = 2 * baseDist * halfTan * camera.aspect;
          framePull = Math.max(1, neededWidth / visibleWidth);
        } else {
          camera.fov = 40;
          framePull = 1;
        }
        camera.updateProjectionMatrix();
        if (narrowFrame) {
          camera.position.set(
            0.6 + baseDir.x * baseDist * framePull,
            0.4 + baseDir.y * baseDist * framePull,
            baseDir.z * baseDist * framePull
          );
          camera.lookAt(0.6, 0.4, 0);
        }
        renderer.setSize(rw, rh, false);
      };
      resize();
      const ro = new ResizeObserver(resize);
      ro.observe(mount);

      // Pause offscreen
      let visible = true;
      const visIo = new IntersectionObserver(
        (entries) => {
          visible = entries[0]?.isIntersecting ?? true;
        },
        { rootMargin: "120px" }
      );
      visIo.observe(container);

      // Keyboard controls ONLY when arena is focused (zero page scroll hijacking)
      const onKeyDown = (e: KeyboardEvent) => {
        if (!container.contains(document.activeElement)) return;
        const k = e.key.toLowerCase();
        if (["w", "a", "s", "d", "arrowup", "arrowdown", "arrowleft", "arrowright"].includes(k)) {
          e.preventDefault();
        }
        if (k === "w" || k === "arrowup") inputRef.current.up = true;
        if (k === "s" || k === "arrowdown") inputRef.current.down = true;
        if (k === "a" || k === "arrowleft") inputRef.current.left = true;
        if (k === "d" || k === "arrowright") inputRef.current.right = true;
      };
      const onKeyUp = (e: KeyboardEvent) => {
        const k = e.key.toLowerCase();
        if (k === "w" || k === "arrowup") inputRef.current.up = false;
        if (k === "s" || k === "arrowdown") inputRef.current.down = false;
        if (k === "a" || k === "arrowleft") inputRef.current.left = false;
        if (k === "d" || k === "arrowright") inputRef.current.right = false;
      };
      window.addEventListener("keydown", onKeyDown);
      window.addEventListener("keyup", onKeyUp);

      let raf = 0;
      let last = performance.now();
      let reportedKnocked = 0;

      const step = (dt: number) => {
        if (inputRef.current.resetRequested) {
          inputRef.current.resetRequested = false;
          reportedKnocked = 0;
          resetArena();
        }

        const inp = inputRef.current;
        let throttle = (inp.up ? 1 : 0) - (inp.down ? 1 : 0);
        let steerInput = (inp.left ? 1 : 0) - (inp.right ? 1 : 0);

        if (inp.joyActive) {
          const mag = Math.hypot(inp.joyX, inp.joyY);
          if (mag > 0.12) {
            const desiredAngle = Math.atan2(-inp.joyY, inp.joyX);
            let diff = desiredAngle - car.angle;
            while (diff > Math.PI) diff -= Math.PI * 2;
            while (diff < -Math.PI) diff += Math.PI * 2;
            steerInput = Math.max(-1, Math.min(1, diff * 2.4));
            throttle = Math.min(1, mag);
          }
        }

        const accel = 16;
        if (throttle !== 0) {
          car.speed += throttle * accel * dt;
        } else {
          car.speed *= Math.pow(0.08, dt);
        }
        car.speed = Math.max(-5.5, Math.min(11.5, car.speed));

        car.steer += (steerInput * 0.45 - car.steer) * Math.min(1, dt * 12);
        if (Math.abs(car.speed) > 0.08) {
          const dirSign = car.speed >= 0 ? 1 : -1;
          car.angle += steerInput * 2.6 * dt * dirSign * Math.min(1, Math.abs(car.speed) / 3);
        }

        car.x += Math.cos(car.angle) * car.speed * dt;
        car.z -= Math.sin(car.angle) * car.speed * dt;

        // Keep car inside arena bounds with soft bounce
        const maxX = ARENA_W / 2 - 1.3;
        const maxZ = ARENA_D / 2 - 1.1;
        if (car.x < -maxX) {
          car.x = -maxX;
          car.speed *= -0.35;
        } else if (car.x > maxX) {
          car.x = maxX;
          car.speed *= -0.35;
        }
        if (car.z < -maxZ) {
          car.z = -maxZ;
          car.speed *= -0.35;
        } else if (car.z > maxZ) {
          car.z = maxZ;
          car.speed *= -0.35;
        }

        carGroup.position.set(car.x, 0, car.z);
        carGroup.rotation.y = car.angle;
        // Subtle pitch/roll suspension feel
        carGroup.rotation.z = -throttle * 0.028;
        carGroup.rotation.x = steerInput * Math.min(1, Math.abs(car.speed) / 8) * 0.04;

        for (const p of frontWheelPivots) p.rotation.y = car.steer;
        for (const wh of wheels) wh.rotation.z -= car.speed * dt * 3.5;

        // Car-to-letter & letter-to-letter 3D physics
        let knockedNow = 0;
        for (let i = 0; i < letters.length; i++) {
          const l = letters[i];
          const dx = l.x - car.x;
          const dz = l.z - car.z;
          const dist = Math.hypot(dx, dz);
          if (dist < 1.62 && l.y < 1.4) {
            const nx = dx / (dist || 1);
            const nz = dz / (dist || 1);
            const impact = Math.max(4.5, Math.abs(car.speed) * 1.35 + 3.5);
            l.vx += nx * impact + Math.cos(car.angle) * car.speed * 0.45;
            l.vz += nz * impact - Math.sin(car.angle) * car.speed * 0.45;
            l.vy = Math.max(l.vy, 3.6 + Math.abs(car.speed) * 0.35);
            l.vrx += (Math.random() - 0.5) * 9;
            l.vry += (Math.random() - 0.5) * 10;
            l.vrz += (Math.random() - 0.5) * 9;
            l.knocked = true;
            car.speed *= 0.84;
          }

          // Letter-to-letter domino collisions
          for (let j = i + 1; j < letters.length; j++) {
            const o = letters[j];
            const ddx = o.x - l.x;
            const ddz = o.z - l.z;
            const dd = Math.hypot(ddx, ddz);
            if (dd < 1.15 && dd > 0.001 && Math.abs(o.y - l.y) < 1.4) {
              const push = (1.15 - dd) * 0.5;
              const nnx = ddx / dd;
              const nnz = ddz / dd;
              l.x -= nnx * push;
              l.z -= nnz * push;
              o.x += nnx * push;
              o.z += nnz * push;
              const relVx = l.vx - o.vx;
              const relVz = l.vz - o.vz;
              if (Math.hypot(relVx, relVz) > 1.2) {
                o.vx += relVx * 0.55;
                o.vz += relVz * 0.55;
                o.vy = Math.max(o.vy, 2.2);
                o.vrx += (Math.random() - 0.5) * 6;
                o.vrz += (Math.random() - 0.5) * 6;
                o.knocked = true;
              }
            }
          }

          // Integrate letter 3D motion
          l.x += l.vx * dt;
          l.z += l.vz * dt;
          l.y += l.vy * dt;
          if (l.y > 0 || l.vy > 0) {
            l.vy -= 18 * dt;
          }
          if (l.y < 0) {
            l.y = 0;
            if (Math.abs(l.vy) > 1.4) {
              l.vy = -l.vy * 0.42;
            } else {
              l.vy = 0;
            }
          }

          l.vx *= Math.pow(0.18, dt);
          l.vz *= Math.pow(0.18, dt);
          l.rx += l.vrx * dt;
          l.ry += l.vry * dt;
          l.rz += l.vrz * dt;
          l.vrx *= Math.pow(0.12, dt);
          l.vry *= Math.pow(0.12, dt);
          l.vrz *= Math.pow(0.12, dt);

          // Arena wall bounce for letters
          const lMaxX = ARENA_W / 2 - 0.9;
          const lMaxZ = ARENA_D / 2 - 0.9;
          if (l.x < -lMaxX) { l.x = -lMaxX; l.vx *= -0.5; }
          if (l.x > lMaxX) { l.x = lMaxX; l.vx *= -0.5; }
          if (l.z < -lMaxZ) { l.z = -lMaxZ; l.vz *= -0.5; }
          if (l.z > lMaxZ) { l.z = lMaxZ; l.vz *= -0.5; }

          l.group.position.set(l.x, l.y, l.z);
          l.group.rotation.set(l.rx, l.ry, l.rz);

          if (l.knocked) knockedNow++;
        }

        if (knockedNow !== reportedKnocked) {
          reportedKnocked = knockedNow;
          setKnockedCount(knockedNow);
        }

        if (narrowFrame) {
          // Phone: fixed, pulled-back framing centred between the car and the letters
          const k = Math.min(1, dt * 4);
          const cx = 0.6 + baseDir.x * baseDist * framePull;
          const cy = 0.4 + baseDir.y * baseDist * framePull;
          const cz = 0 + baseDir.z * baseDist * framePull;
          camera.position.x += (cx - camera.position.x) * k;
          camera.position.y += (cy - camera.position.y) * k;
          camera.position.z += (cz - camera.position.z) * k;
          camera.lookAt(0.6, 0.4, 0);
        } else {
        // Smooth studio camera subtly follows car without losing the arena
        const targetCamX = car.x * 0.28 + 0.4;
        const targetCamZ = 13.6 + car.z * 0.2;
        camera.position.x += (targetCamX - camera.position.x) * Math.min(1, dt * 4);
        camera.position.z += (targetCamZ - camera.position.z) * Math.min(1, dt * 4);
        camera.lookAt(car.x * 0.22 + 0.6, 0.5, car.z * 0.22);
        }

        renderer.render(scene, camera);
      };

      // Render crisp initial frame immediately
      step(0.016);
      setReady(true);

      if (!reduced) {
        const loop = (now: number) => {
          raf = requestAnimationFrame(loop);
          if (!visible) {
            last = now;
            return;
          }
          const dt = Math.min(0.05, (now - last) / 1000);
          last = now;
          step(dt);
        };
        raf = requestAnimationFrame(loop);
      }

      cleanupScene = () => {
        cancelAnimationFrame(raf);
        window.removeEventListener("keydown", onKeyDown);
        window.removeEventListener("keyup", onKeyUp);
        ro.disconnect();
        visIo.disconnect();
        renderer.dispose();
      };
    };

    // Lazy-load Three.js only when this section approaches the viewport
    const lazyIo = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          lazyIo.disconnect();
          void initThreeScene();
        }
      },
      { rootMargin: "320px" }
    );
    lazyIo.observe(container);

    return () => {
      cancelled = true;
      lazyIo.disconnect();
      cleanupScene?.();
    };
  }, []);

  // Touch / pointer joystick handlers (isolated to the drive pad so page scroll is never hijacked)
  const joyPadRef = useRef<HTMLDivElement>(null);
  const [knobPos, setKnobPos] = useState({ x: 0, y: 0 });

  const updateJoystick = (clientX: number, clientY: number) => {
    const pad = joyPadRef.current;
    if (!pad) return;
    const rect = pad.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const maxR = rect.width * 0.36;
    let dx = clientX - cx;
    let dy = clientY - cy;
    const dist = Math.hypot(dx, dy);
    if (dist > maxR) {
      dx = (dx / dist) * maxR;
      dy = (dy / dist) * maxR;
    }
    setKnobPos({ x: dx, y: dy });
    inputRef.current.joyX = dx / maxR;
    inputRef.current.joyY = dy / maxR;
    inputRef.current.joyActive = true;
  };

  const releaseJoystick = () => {
    setKnobPos({ x: 0, y: 0 });
    inputRef.current.joyX = 0;
    inputRef.current.joyY = 0;
    inputRef.current.joyActive = false;
  };

  return (
    <div
      ref={containerRef}
      tabIndex={0}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      aria-label="Interactive 3D car arena — drive into the 3D letters"
      className={[
        "relative mt-10 overflow-hidden rounded-[10px] border bg-[#090b10] shadow-[0_24px_60px_rgba(0,0,0,0.55)] outline-none transition-colors",
        focused ? "border-signal" : "border-hairline",
      ].join(" ")}
    >
      {/* Clean studio top bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline/80 bg-ink-raised/90 px-4 py-2.5 sm:px-5">
        <div className="flex items-center gap-2.5 font-mono text-[10.5px] tracking-[0.16em]">
          <span className="h-2 w-2 rounded-full bg-signal shadow-[0_0_8px_#e04a3a]" />
          <span className="font-semibold text-bone">Take a drive</span>
          <span className="hidden text-grey sm:inline">·</span>
          <span className="hidden text-bone-dim sm:inline">
            {focused ? "Use WASD or Arrow keys" : "Click to steer with keys, or drag the drive pad"}
          </span>
        </div>
        <div className="flex items-center gap-3 font-mono text-[10.5px] tracking-[0.14em]">
          <span className="text-amber">
            KNOCKED {knockedCount}/{WORD.length}
          </span>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 rounded-[4px] border border-hairline bg-ink px-2.5 py-1 text-bone-dim transition-colors hover:border-signal hover:text-bone"
          >
            <RotateCcw className="h-3 w-3" />
            RESET
          </button>
        </div>
      </div>

      {/* 3D WebGL viewport */}
      <div className="relative h-[320px] w-full sm:h-[390px] lg:h-[430px]">
        <div ref={mountRef} className="h-full w-full cursor-pointer" />

        {!ready && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#090b10]">
            <span className="font-mono text-[11px] tracking-[0.18em] text-grey">
              Getting the car ready...
            </span>
          </div>
        )}

        {/* Touch & Mouse Drive Pad (isolated touch-action so page scroll never gets hijacked) */}
        <div
          ref={joyPadRef}
          onPointerDown={(e) => {
            e.stopPropagation();
            e.currentTarget.setPointerCapture(e.pointerId);
            updateJoystick(e.clientX, e.clientY);
          }}
          onPointerMove={(e) => {
            if (!inputRef.current.joyActive) return;
            e.stopPropagation();
            updateJoystick(e.clientX, e.clientY);
          }}
          onPointerUp={releaseJoystick}
          onPointerCancel={releaseJoystick}
          style={{ touchAction: "none" }}
          aria-label="Drag to drive the 3D car"
          className="absolute bottom-4 left-4 flex h-[86px] w-[86px] cursor-grab items-center justify-center rounded-full border border-white/15 bg-ink/75 backdrop-blur-md active:cursor-grabbing sm:h-[94px] sm:w-[94px]"
        >
          <div className="pointer-events-none absolute inset-2 rounded-full border border-dashed border-white/15" />
          <div
            style={{ transform: `translate(${knobPos.x}px, ${knobPos.y}px)` }}
            className="pointer-events-none flex h-9 w-9 items-center justify-center rounded-full bg-signal text-[9px] font-bold tracking-[0.12em] text-ink shadow-[0_0_16px_rgba(224,74,58,0.65)]"
          >
            DRIVE
          </div>
        </div>

        {/* Subtle bottom-right hint on mobile */}
        <div className="pointer-events-none absolute bottom-4 right-4 rounded-full border border-white/10 bg-ink/70 px-3 py-1 font-mono text-[9.5px] tracking-[0.14em] text-bone-dim backdrop-blur-sm sm:hidden">
          DRAG PAD TO DRIVE
        </div>
      </div>
    </div>
  );
}
