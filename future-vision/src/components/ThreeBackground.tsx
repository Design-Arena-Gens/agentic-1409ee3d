"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { useRef, useMemo } from "react";
import * as THREE from "three";

function NeonParticles() {
  const points = useRef<THREE.Points>(null!);
  const num = 1500;
  const positions = useMemo(() => {
    const arr = new Float32Array(num * 3);
    for (let i = 0; i < num; i++) {
      const r = 20 * Math.random();
      const angle = Math.random() * Math.PI * 2;
      const y = (Math.random() - 0.5) * 10;
      arr[i * 3] = Math.cos(angle) * r;
      arr[i * 3 + 1] = y;
      arr[i * 3 + 2] = Math.sin(angle) * r;
    }
    return arr;
  }, []);

  useFrame(({ clock }) => {
    if (!points.current) return;
    const t = clock.getElapsedTime();
    points.current.rotation.y = t * 0.05;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial size={0.08} color="#2BD2FF" transparent opacity={0.9} />
    </points>
  );
}

function NeonGrid() {
  const grid = useRef<THREE.Mesh>(null!);
  useFrame(({ clock }) => {
    if (!grid.current) return;
    grid.current.position.y = -2 - Math.sin(clock.getElapsedTime() * 0.5) * 0.25;
  });

  return (
    <mesh ref={grid} rotation={[-Math.PI / 2.2, 0, 0]}>
      <planeGeometry args={[80, 80, 80, 80]} />
      <meshBasicMaterial color="#784BA0" wireframe opacity={0.15} transparent />
    </mesh>
  );
}

export function ThreeBackground() {
  return (
    <div className="absolute inset-0 -z-10">
      <Canvas camera={{ position: [0, 4, 12], fov: 60 }}>
        <color attach="background" args={["#05060A"]} />
        <NeonParticles />
        <NeonGrid />
        <ambientLight intensity={0.6} />
        <pointLight position={[3, 6, 3]} color={"#2BD2FF"} intensity={1.2} />
        <pointLight position={[-3, -6, -3]} color={"#FF3CAC"} intensity={0.9} />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
      </Canvas>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(120,75,160,0.15),transparent_60%)]" />
    </div>
  );
}
