"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Environment, Float, Lightformer } from "@react-three/drei";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

/** Plate cross-section, revolved around the bar: a rim, a recessed face and a raised hub. */
function plateProfile(outer: number, thickness: number) {
  const h = thickness / 2;
  const pts: [number, number][] = [
    [0.07, -h * 0.7],
    [0.16, -h * 0.7],
    [0.18, -h * 0.45],
    [outer * 0.78, -h * 0.45],
    [outer * 0.84, -h],
    [outer - 0.03, -h],
    [outer, -h + 0.03],
    [outer, h - 0.03],
    [outer - 0.03, h],
    [outer * 0.84, h],
    [outer * 0.78, h * 0.45],
    [0.18, h * 0.45],
    [0.16, h * 0.7],
    [0.07, h * 0.7],
  ];
  return pts.map(([x, y]) => new THREE.Vector2(x, y));
}

function DumbbellModel() {
  const group = useRef<THREE.Group>(null);
  const pointer = useThree((s) => s.pointer);

  const { bigPlate, smallPlate, handle, collar, cap, ring, ringSmall, groove } = useMemo(
    () => ({
      bigPlate: new THREE.LatheGeometry(plateProfile(0.95, 0.24), 96),
      smallPlate: new THREE.LatheGeometry(plateProfile(0.74, 0.18), 96),
      handle: new THREE.CylinderGeometry(0.085, 0.085, 1.9, 48),
      collar: new THREE.CylinderGeometry(0.2, 0.2, 0.12, 48),
      cap: new THREE.CylinderGeometry(0.16, 0.14, 0.12, 48),
      ring: new THREE.TorusGeometry(0.93, 0.012, 12, 128),
      ringSmall: new THREE.TorusGeometry(0.72, 0.01, 12, 128),
      groove: new THREE.TorusGeometry(0.088, 0.006, 8, 48),
    }),
    [],
  );

  const materials = useMemo(
    () => ({
      plate: new THREE.MeshPhysicalMaterial({ color: "#10141f", metalness: 0.45, roughness: 0.38, clearcoat: 1, clearcoatRoughness: 0.15 }),
      chrome: new THREE.MeshPhysicalMaterial({ color: "#e6ebf5", metalness: 1, roughness: 0.14 }),
      blue: new THREE.MeshStandardMaterial({ color: "#4FB8FF", emissive: "#4FB8FF", emissiveIntensity: 2.2, toneMapped: false }),
      amber: new THREE.MeshStandardMaterial({ color: "#FFA94D", emissive: "#FFA94D", emissiveIntensity: 2.2, toneMapped: false }),
    }),
    [],
  );

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    const t = state.clock.elapsedTime;
    const targetY = -0.5 + pointer.x * 0.5 + Math.sin(t * 0.3) * 0.15;
    const targetX = 0.35 - pointer.y * 0.3;
    g.rotation.y += (targetY - g.rotation.y) * Math.min(1, delta * 2.5);
    g.rotation.x += (targetX - g.rotation.x) * Math.min(1, delta * 2.5);
  });

  const side = (s: 1 | -1) => (
    <group key={s}>
      {/* plates are lathed around Y; rotate them onto the X bar */}
      <mesh geometry={bigPlate} material={materials.plate} position={[s * 0.62, 0, 0]} rotation={[0, 0, Math.PI / 2]} />
      <mesh geometry={ring} material={s === 1 ? materials.amber : materials.blue} position={[s * 0.62 + s * 0.121, 0, 0]} rotation={[0, Math.PI / 2, 0]} />
      <mesh geometry={smallPlate} material={materials.plate} position={[s * 0.85, 0, 0]} rotation={[0, 0, Math.PI / 2]} />
      <mesh geometry={ringSmall} material={s === 1 ? materials.amber : materials.blue} position={[s * 0.85 + s * 0.091, 0, 0]} rotation={[0, Math.PI / 2, 0]} />
      <mesh geometry={collar} material={materials.chrome} position={[s * 0.44, 0, 0]} rotation={[0, 0, Math.PI / 2]} />
      <mesh geometry={cap} material={materials.chrome} position={[s * 1.0, 0, 0]} rotation={[0, 0, (s * Math.PI) / 2]} />
    </group>
  );

  return (
    <group ref={group} scale={1.05}>
      <mesh geometry={handle} material={materials.chrome} rotation={[0, 0, Math.PI / 2]} />
      {Array.from({ length: 11 }, (_, i) => (
        <mesh key={i} geometry={groove} material={materials.plate} position={[-0.3 + i * 0.06, 0, 0]} rotation={[0, Math.PI / 2, 0]} />
      ))}
      {side(1)}
      {side(-1)}
    </group>
  );
}

export default function Dumbbell3D({ className }: { className?: string }) {
  const wrap = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: "200px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrap} className={className} aria-hidden>
      <Canvas
        frameloop={visible ? "always" : "never"}
        camera={{ position: [0, 0.2, 5], fov: 34 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.2} />
        <Float speed={1.6} rotationIntensity={0.35} floatIntensity={0.9}>
          <DumbbellModel />
        </Float>
        <Environment resolution={256}>
          <Lightformer form="rect" intensity={5} color="#4FB8FF" position={[-5, 2, 2]} scale={[8, 2, 1]} />
          <Lightformer form="rect" intensity={4} color="#FFA94D" position={[5, -1, 2]} scale={[8, 2, 1]} />
          <Lightformer form="ring" intensity={3} color="#ffffff" position={[0, 4, 3]} scale={3} />
          <Lightformer form="rect" intensity={0.5} color="#9B8CFF" position={[0, 0, -6]} scale={[12, 12, 1]} />
        </Environment>
        <ContactShadows position={[0, -1.35, 0]} opacity={0.55} scale={7} blur={2.6} far={3} color="#000000" />
      </Canvas>
    </div>
  );
}
