"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import gsap from "gsap";

const SECONDARY_IMAGES = [
  { src: "/hero/dragon.webp", label: "Studio Emblem" },
  { src: "/hero/bg-2.webp", label: "Atmosphere II" },
  { src: "/hero/bg-3.webp", label: "Atmosphere III" },
];

const VERTEX_SHADER = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision mediump float;
  uniform sampler2D uTexture1;
  uniform sampler2D uTexture2;
  uniform float uProgress;
  uniform float uTime;
  uniform vec2 uPointer;
  uniform vec2 uResolution;
  uniform vec2 uTex1Size;
  uniform vec2 uTex2Size;
  varying vec2 vUv;

  vec2 coverUv(vec2 uv, vec2 res, vec2 texSize, vec2 focus) {
    float screenAspect = res.x / max(res.y, 1.0);
    float texAspect = texSize.x / max(texSize.y, 1.0);
    vec2 scale = vec2(1.0);
    if (screenAspect > texAspect) {
      scale.y = texAspect / screenAspect;
    } else {
      scale.x = screenAspect / texAspect;
    }
    return (uv - focus) * scale + focus;
  }

  void main() {
    vec2 parallax = (uPointer - 0.5) * 0.022;
    vec2 uv1 = coverUv(vUv + parallax, uResolution, uTex1Size, vec2(0.72, 0.25));
    vec2 uv2 = coverUv(vUv - parallax * 0.7, uResolution, uTex2Size, vec2(0.68, 0.42));

    float wave = sin(vUv.y * 9.0 + uTime * 0.9) * cos(vUv.x * 7.0 - uTime * 0.65);
    float ripple = sin(length(vUv - uPointer) * 14.0 - uTime * 2.1) * 0.5 + 0.5;
    float distortion = (wave * 0.11 + (ripple - 0.5) * 0.08) * sin(uProgress * 3.14159265);

    vec2 displacedUv1 = uv1 + vec2(distortion * 0.55, distortion * 0.35);
    vec2 displacedUv2 = uv2 - vec2(distortion * 0.45, distortion * 0.45);

    vec4 texture1 = texture2D(uTexture1, clamp(displacedUv1, 0.0, 1.0));
    vec4 texture2 = texture2D(uTexture2, clamp(displacedUv2, 0.0, 1.0));

    float mixFactor = clamp(uProgress + distortion * 1.45, 0.0, 1.0);
    vec4 colour = mix(texture1, texture2, mixFactor);

    // Subtle atmospheric readability fade on the left editorial side while portrait shines right
    float leftFade = smoothstep(0.06, 0.66, vUv.x);
    float bottomFade = smoothstep(0.0, 0.32, vUv.y);
    float presence = mix(0.28, 0.88, leftFade) * mix(0.45, 1.0, bottomFade);
    vec3 obsidian = vec3(0.031, 0.031, 0.027);
    vec3 finalRgb = mix(obsidian, colour.rgb, presence);

    gl_FragColor = vec4(finalRgb, 1.0);
  }
`;

export function ShaderPortraitCanvas({
  hovered,
  secondaryIndex,
}: {
  hovered: boolean;
  secondaryIndex: number;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const materialRef = useRef<THREE.ShaderMaterial | null>(null);
  const texturesRef = useRef<THREE.Texture[]>([]);
  const [webglReady, setWebglReady] = useState(false);

  // Tween material.uniforms.uProgress smoothly via GSAP when hovered changes
  useEffect(() => {
    const mat = materialRef.current;
    if (!mat) return;
    gsap.to(mat.uniforms.uProgress, {
      value: hovered ? 1 : 0,
      duration: 1.2,
      ease: "power2.inOut",
      overwrite: true,
    });
  }, [hovered]);

  // Swap secondary texture cleanly when user cycles plate
  useEffect(() => {
    const mat = materialRef.current;
    const tex = texturesRef.current[secondaryIndex];
    if (!mat || !tex) return;
    mat.uniforms.uTexture2.value = tex;
    const img = tex.image as { width?: number; height?: number } | undefined;
    if (img?.width && img?.height) {
      mat.uniforms.uTex2Size.value.set(img.width, img.height);
    }
  }, [secondaryIndex]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.8));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const loader = new THREE.TextureLoader();

    const tex1 = loader.load("/hero/bg-4.webp", (t) => {
      t.minFilter = THREE.LinearFilter;
      t.magFilter = THREE.LinearFilter;
      const img = t.image as { width?: number; height?: number };
      if (img?.width && img?.height && materialRef.current) {
        materialRef.current.uniforms.uTex1Size.value.set(img.width, img.height);
      }
      setWebglReady(true);
    });

    const secTextures = SECONDARY_IMAGES.map((item, idx) =>
      loader.load(item.src, (t) => {
        t.minFilter = THREE.LinearFilter;
        t.magFilter = THREE.LinearFilter;
        if (idx === 0 && materialRef.current) {
          const img = t.image as { width?: number; height?: number };
          if (img?.width && img?.height) {
            materialRef.current.uniforms.uTex2Size.value.set(img.width, img.height);
          }
        }
      }),
    );
    texturesRef.current = secTextures;

    const material = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      uniforms: {
        uTexture1: { value: tex1 },
        uTexture2: { value: secTextures[0] },
        uProgress: { value: 0 },
        uTime: { value: 0 },
        uPointer: { value: new THREE.Vector2(0.5, 0.5) },
        uResolution: { value: new THREE.Vector2(container.clientWidth, container.clientHeight) },
        uTex1Size: { value: new THREE.Vector2(1600, 1066) },
        uTex2Size: { value: new THREE.Vector2(1600, 1066) },
      },
    });
    materialRef.current = material;

    const geometry = new THREE.PlaneGeometry(2, 2);
    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      renderer.setSize(w, h);
      material.uniforms.uResolution.value.set(w, h);
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = Math.max(0, Math.min(1, (e.clientX - rect.left) / Math.max(rect.width, 1)));
      const ny = Math.max(0, Math.min(1, 1 - (e.clientY - rect.top) / Math.max(rect.height, 1)));
      gsap.to(material.uniforms.uPointer.value, {
        x: nx,
        y: ny,
        duration: 0.7,
        ease: "power2.out",
        overwrite: true,
      });
    };

    window.addEventListener("resize", onResize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    let rafId = 0;
    const clock = new THREE.Clock();
    const renderLoop = () => {
      material.uniforms.uTime.value = clock.getElapsedTime();
      renderer.render(scene, camera);
      rafId = requestAnimationFrame(renderLoop);
    };
    rafId = requestAnimationFrame(renderLoop);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointerMove);
      geometry.dispose();
      material.dispose();
      tex1.dispose();
      secTextures.forEach((t) => t.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
      materialRef.current = null;
    };
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Graceful fallback portrait beneath canvas so first paint is instant */}
      <img
        src="/hero/bg-4.webp"
        alt="Mosaic portrait of Lunga Xhamela"
        className="h-full w-full object-cover object-[74%_22%] transition-opacity duration-700"
        style={{ opacity: webglReady ? 0 : 0.65 }}
      />
      <div ref={containerRef} className="absolute inset-0" />
    </div>
  );
}

export { SECONDARY_IMAGES };
