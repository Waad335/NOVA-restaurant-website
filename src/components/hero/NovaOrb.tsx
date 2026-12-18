"use client";

import { Float, MeshDistortMaterial, Sparkles } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import type { Group, Mesh } from "three";

/**
 * The hero's floating "molecular dish": a glossy, slowly morphing sphere
 * (think a spherified sauce pearl) resting in two light-rings like a plate,
 * orbited by caviar-like pearls. It leans toward the pointer.
 */

const pointer = { x: 0, y: 0 };

function Dish() {
  const group = useRef<Group>(null);
  const pearls = useRef<Group>(null);
  const ringA = useRef<Mesh>(null);
  const ringB = useRef<Mesh>(null);

  const pearlData = useMemo(
    () =>
      Array.from({ length: 11 }, (_, i) => {
        const angle = (i / 11) * Math.PI * 2;
        const radius = 1.75 + (i % 3) * 0.18;
        return {
          position: [Math.cos(angle) * radius, Math.sin(angle * 2) * 0.18, Math.sin(angle) * radius] as [number, number, number],
          scale: 0.07 + (i % 4) * 0.025,
          color: i % 3 === 0 ? "#00D9FF" : i % 3 === 1 ? "#C5A6FF" : "#F2F2F5",
        };
      }),
    [],
  );

  useFrame((state, delta) => {
    const g = group.current;
    if (g) {
      // Ease toward the pointer for a calm, weighty parallax
      g.rotation.y += (pointer.x * 0.55 - g.rotation.y) * Math.min(1, delta * 2.2);
      g.rotation.x += (-pointer.y * 0.35 - g.rotation.x) * Math.min(1, delta * 2.2);
    }
    if (pearls.current) pearls.current.rotation.y += delta * 0.25;
    if (ringA.current) ringA.current.rotation.z += delta * 0.12;
    if (ringB.current) ringB.current.rotation.z -= delta * 0.08;
  });

  return (
    <group ref={group}>
      <Float speed={1.4} rotationIntensity={0.35} floatIntensity={1.1}>
        <mesh>
          <sphereGeometry args={[1.12, 128, 128]} />
          <MeshDistortMaterial
            color="#7657FF"
            emissive="#24125e"
            emissiveIntensity={0.6}
            roughness={0.12}
            metalness={0.25}
            distort={0.32}
            speed={1.6}
          />
        </mesh>
        {/* Inner glow shell */}
        <mesh scale={1.22}>
          <sphereGeometry args={[1.12, 48, 48]} />
          <meshBasicMaterial color="#C5A6FF" transparent opacity={0.06} />
        </mesh>

        <group rotation={[Math.PI / 2.3, 0, 0]}>
          <mesh ref={ringA}>
            <torusGeometry args={[1.95, 0.022, 16, 220]} />
            <meshStandardMaterial color="#00D9FF" emissive="#00D9FF" emissiveIntensity={1.6} toneMapped={false} />
          </mesh>
          <mesh ref={ringB} rotation={[0.18, 0.12, 0]}>
            <torusGeometry args={[2.25, 0.01, 12, 220]} />
            <meshStandardMaterial color="#C5A6FF" emissive="#C5A6FF" emissiveIntensity={1.1} toneMapped={false} />
          </mesh>
        </group>

        <group ref={pearls} rotation={[0.35, 0, 0.15]}>
          {pearlData.map((p, i) => (
            <mesh key={i} position={p.position} scale={p.scale}>
              <sphereGeometry args={[1, 24, 24]} />
              <meshPhysicalMaterial color={p.color} roughness={0.08} metalness={0.1} clearcoat={1} emissive={p.color} emissiveIntensity={0.25} />
            </mesh>
          ))}
        </group>
      </Float>
    </group>
  );
}

export default function NovaOrb() {
  const wrapper = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    // Stop rendering when the hero is off-screen to save battery and GPU
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0 });
    if (wrapper.current) observer.observe(wrapper.current);
    return () => {
      window.removeEventListener("pointermove", onMove);
      observer.disconnect();
    };
  }, []);

  return (
    <div ref={wrapper} className="size-full" aria-hidden="true">
      <Canvas
        frameloop={inView ? "always" : "never"}
        dpr={[1, 1.75]}
        camera={{ position: [0, 0.2, 6.2], fov: 38 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={0.35} />
        <directionalLight position={[2, 4, 5]} intensity={1.4} color="#F2F2F5" />
        <pointLight position={[-4, 2, 3]} intensity={40} color="#7657FF" />
        <pointLight position={[4, -2, 2]} intensity={28} color="#00D9FF" />
        <Dish />
        <Sparkles count={70} scale={[9, 6, 4]} size={2.2} speed={0.35} opacity={0.7} color="#C5A6FF" />
      </Canvas>
    </div>
  );
}
