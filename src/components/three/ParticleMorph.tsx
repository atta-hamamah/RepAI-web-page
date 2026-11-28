"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { MeshSurfaceSampler } from "three/examples/jsm/math/MeshSurfaceSampler.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

export type MorphShape = "coach" | "plan" | "log" | "aura";

// ── Shapes ───────────────────────────────────────────────
// Each shape is N points on a surface, roughly fitting a 2.2-unit box.

function fibonacciSphere(n: number, r: number) {
  const out = new Float32Array(n * 3);
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2;
    const radius = Math.sqrt(1 - y * y);
    const theta = golden * i;
    out[i * 3] = Math.cos(theta) * radius * r;
    out[i * 3 + 1] = y * r;
    out[i * 3 + 2] = Math.sin(theta) * radius * r;
  }
  return out;
}

function sample(geometry: THREE.BufferGeometry, n: number) {
  const mesh = new THREE.Mesh(geometry, new THREE.MeshBasicMaterial());
  const sampler = new MeshSurfaceSampler(mesh).build();
  const out = new Float32Array(n * 3);
  const p = new THREE.Vector3();
  for (let i = 0; i < n; i++) {
    sampler.sample(p);
    out.set([p.x, p.y, p.z], i * 3);
  }
  geometry.dispose();
  return out;
}

function cylinderX(radius: number, length: number, x: number, segments = 48) {
  const g = new THREE.CylinderGeometry(radius, radius, length, segments, 1);
  g.rotateZ(Math.PI / 2);
  g.translate(x, 0, 0);
  return g;
}

function dumbbell(n: number) {
  const parts = [cylinderX(0.08, 1.3, 0, 24)];
  for (const side of [-1, 1]) {
    parts.push(cylinderX(0.15, 0.07, side * 0.6));
    parts.push(cylinderX(0.62, 0.15, side * 0.74));
    parts.push(cylinderX(0.5, 0.12, side * 0.88));
    parts.push(cylinderX(0.13, 0.12, side * 1.0, 24));
  }
  const g = mergeGeometries(parts);
  parts.forEach((p) => p.dispose());
  return sample(g, n);
}

function barChart(n: number) {
  const heights = [0.55, 0.85, 1.15, 1.5, 1.95];
  const w = 0.3;
  const gap = 0.13;
  const total = heights.length * w + (heights.length - 1) * gap;
  const parts: THREE.BufferGeometry[] = heights.map((h, i) => {
    const g = new THREE.BoxGeometry(w, h, w, 2, 4, 2);
    g.translate(-total / 2 + w / 2 + i * (w + gap), -1 + h / 2, 0);
    return g;
  });
  const base = new THREE.BoxGeometry(total + 0.3, 0.05, 0.7, 4, 1, 2);
  base.translate(0, -1.03, 0);
  parts.push(base);
  const g = mergeGeometries(parts);
  parts.forEach((p) => p.dispose());
  return sample(g, n);
}

function knot(n: number) {
  return sample(new THREE.TorusKnotGeometry(0.68, 0.2, 260, 24, 2, 3), n);
}

function buildShapes(n: number): Record<MorphShape, Float32Array> {
  return {
    coach: fibonacciSphere(n, 1.05),
    plan: barChart(n),
    log: dumbbell(n),
    aura: knot(n),
  };
}

// ── Shader ───────────────────────────────────────────────

const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uMorph;
  uniform float uSize;
  uniform float uPixelRatio;
  attribute vec3 aFrom;
  attribute vec3 aTo;
  attribute float aRand;
  varying float vMix;
  varying float vAlpha;

  void main() {
    float t = smoothstep(0.0, 1.0, clamp((uMorph - aRand * 0.35) / 0.65, 0.0, 1.0));
    vec3 pos = mix(aFrom, aTo, t);
    vec3 dir = normalize(pos + vec3(0.0001));
    // Points burst outwards mid-morph, then settle into the new shape.
    pos += dir * sin(t * 3.14159) * (0.25 + aRand * 0.55);
    // Slow breathing ripple.
    pos += dir * sin(uTime * 1.5 + pos.y * 3.2 + aRand * 6.2831) * 0.018;

    vec4 world = modelMatrix * vec4(pos, 1.0);
    vec4 mv = viewMatrix * world;
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * uPixelRatio * (0.55 + aRand * 0.9) / -mv.z;

    vMix = clamp(pos.x * 0.32 - pos.y * 0.28 + 0.5, 0.0, 1.0);
    vAlpha = 0.22 + 0.6 * smoothstep(-1.3, 1.1, world.z);
  }
`;

const fragmentShader = /* glsl */ `
  uniform vec3 uC1;
  uniform vec3 uC2;
  uniform vec3 uC3;
  varying float vMix;
  varying float vAlpha;

  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float a = smoothstep(0.5, 0.05, d);
    vec3 col = vMix < 0.5 ? mix(uC1, uC2, vMix * 2.0) : mix(uC2, uC3, (vMix - 0.5) * 2.0);
    gl_FragColor = vec4(col, a * vAlpha);
  }
`;

const MORPH_SECONDS = 1.7;

/** Deterministic 0..1 noise per index, so rendering stays pure. */
const hash = (i: number) => {
  const x = Math.sin(i * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
};

function Particles({ shape, count, reducedMotion }: { shape: MorphShape; count: number; reducedMotion: boolean }) {
  const shapes = useMemo(() => buildShapes(count), [count]);
  const rand = useMemo(() => Float32Array.from({ length: count }, (_, i) => hash(i)), [count]);
  const initial = useMemo(
    () => ({ position: shapes.coach.slice(), from: shapes.coach.slice(), to: shapes.coach.slice() }),
    [shapes],
  );
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMorph: { value: 1 },
      uSize: { value: 19 },
      uPixelRatio: { value: 1 },
      uC1: { value: new THREE.Color("#4FB8FF") },
      uC2: { value: new THREE.Color("#9B8CFF") },
      uC3: { value: new THREE.Color("#FFA94D") },
    }),
    [],
  );
  const group = useRef<THREE.Group>(null);
  const geo = useRef<THREE.BufferGeometry>(null);
  const mat = useRef<THREE.ShaderMaterial>(null);
  const current = useRef<MorphShape>("coach");
  const pointer = useThree((s) => s.pointer);
  const dpr = useThree((s) => s.viewport.dpr);

  // On a new shape, start from wherever the points are right now.
  useEffect(() => {
    const geometry = geo.current;
    const material = mat.current;
    if (!geometry || !material || shape === current.current) return;
    const from = geometry.getAttribute("aFrom") as THREE.BufferAttribute;
    const to = geometry.getAttribute("aTo") as THREE.BufferAttribute;
    const morph = material.uniforms.uMorph.value as number;
    const f = from.array as Float32Array;
    const tt = to.array as Float32Array;
    for (let i = 0; i < count; i++) {
      const x = Math.min(1, Math.max(0, (morph - rand[i] * 0.35) / 0.65));
      const t = x * x * (3 - 2 * x);
      for (let k = 0; k < 3; k++) {
        const j = i * 3 + k;
        f[j] = f[j] + (tt[j] - f[j]) * t;
      }
    }
    tt.set(shapes[shape]);
    from.needsUpdate = true;
    to.needsUpdate = true;
    material.uniforms.uMorph.value = 0;
    current.current = shape;
  }, [shape, shapes, count, rand]);

  useFrame((_, delta) => {
    const d = Math.min(delta, 0.05);
    const material = mat.current;
    if (material) {
      material.uniforms.uPixelRatio.value = Math.min(dpr, 2);
      material.uniforms.uTime.value += d;
      material.uniforms.uMorph.value = Math.min(1, material.uniforms.uMorph.value + d / MORPH_SECONDS);
    }
    const g = group.current;
    if (!g) return;
    g.rotation.y += d * (reducedMotion ? 0.04 : 0.18);
    const tx = -pointer.y * 0.35 + 0.15;
    g.rotation.x += (tx - g.rotation.x) * 0.05;
    g.position.x += (pointer.x * 0.12 - g.position.x) * 0.05;
  });

  return (
    <group ref={group}>
      <points frustumCulled={false}>
        <bufferGeometry ref={geo}>
          <bufferAttribute attach="attributes-position" args={[initial.position, 3]} />
          <bufferAttribute attach="attributes-aFrom" args={[initial.from, 3]} />
          <bufferAttribute attach="attributes-aTo" args={[initial.to, 3]} />
          <bufferAttribute attach="attributes-aRand" args={[rand, 1]} />
        </bufferGeometry>
        <shaderMaterial
          ref={mat}
          vertexShader={vertexShader}
          fragmentShader={fragmentShader}
          uniforms={uniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}

/** Loaded with ssr: false (see Lazy.tsx), so window is available on first render. */
export default function ParticleMorph({ shape, className }: { shape: MorphShape; className?: string }) {
  const wrap = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const [count] = useState(() => (window.innerWidth < 768 ? 3800 : 7000));
  const [reducedMotion] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: "100px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrap} className={className} aria-hidden>
      <Canvas
        frameloop={visible ? "always" : "never"}
        camera={{ position: [0, 0, 4.4], fov: 40 }}
        dpr={[1, 2]}
        gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
      >
        <Particles shape={shape} count={count} reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  );
}
