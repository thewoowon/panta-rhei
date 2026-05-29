"use client";

import { useRef, useEffect, useReducer } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Suspense } from "react";
import type { Mesh, Group } from "three";

type CoreState = "idle" | "collecting" | "summarizing" | "transmitting" | "error";

function CoreScene({ state }: { state: CoreState }) {
  const sphereRef = useRef<Mesh>(null);
  const ring1Ref = useRef<Mesh>(null);
  const ring2Ref = useRef<Mesh>(null);
  const ring3Ref = useRef<Mesh>(null);

  const ringSpeed = state === "collecting" ? 3 : state === "summarizing" ? 2 : 1;

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (sphereRef.current) {
      sphereRef.current.rotation.y = t * 0.3;
      sphereRef.current.rotation.x = Math.sin(t * 0.5) * 0.1;
    }
    if (ring1Ref.current) ring1Ref.current.rotation.z = t * ringSpeed * 0.4;
    if (ring2Ref.current) {
      ring2Ref.current.rotation.x = t * ringSpeed * 0.25;
      ring2Ref.current.rotation.z = t * ringSpeed * 0.15;
    }
    if (ring3Ref.current) ring3Ref.current.rotation.y = -t * ringSpeed * 0.3;
  });

  const emissiveColor = state === "error" ? "#fb7185" : state === "transmitting" ? "#67e8f9" : "#38bdf8";
  const emissiveIntensity = state === "idle" ? 0.6 : 1.2;

  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[2, 2, 2]} intensity={1.2} color="#38bdf8" />
      <pointLight position={[-2, -1, 1]} intensity={0.6} color="#a78bfa" />

      <mesh ref={sphereRef}>
        <sphereGeometry args={[0.45, 32, 32]} />
        <meshStandardMaterial
          color="#0a1024"
          emissive={emissiveColor}
          emissiveIntensity={emissiveIntensity}
          metalness={0.8}
          roughness={0.2}
          wireframe={state === "summarizing"}
        />
      </mesh>

      <mesh ref={ring1Ref} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.8, 0.012, 8, 64]} />
        <meshStandardMaterial color="#67e8f9" emissive="#67e8f9" emissiveIntensity={0.8} transparent opacity={0.6} />
      </mesh>

      <mesh ref={ring2Ref} rotation={[Math.PI / 4, Math.PI / 6, 0]}>
        <torusGeometry args={[1.1, 0.008, 8, 64]} />
        <meshStandardMaterial color="#a78bfa" emissive="#a78bfa" emissiveIntensity={0.6} transparent opacity={0.45} />
      </mesh>

      <mesh ref={ring3Ref} rotation={[Math.PI / 3, -Math.PI / 5, 0]}>
        <torusGeometry args={[1.4, 0.006, 8, 64]} />
        <meshStandardMaterial color="#38bdf8" emissive="#38bdf8" emissiveIntensity={0.4} transparent opacity={0.3} />
      </mesh>
    </>
  );
}

interface IntelligenceCoreProps {
  state?: CoreState;
  className?: string;
}

export function IntelligenceCore({ state = "idle", className }: IntelligenceCoreProps) {
  const [isMounted, mount] = useReducer(() => true, false);

  useEffect(() => {
    mount();
  }, []);

  if (!isMounted) {
    return (
      <div className={`flex items-center justify-center ${className}`}>
        <div className="relative h-32 w-32">
          <div className="absolute inset-0 rounded-full border border-cosmic-cyan/20 animate-glow-pulse" />
          <div className="absolute inset-4 rounded-full bg-cosmic-blue/20 animate-glow-pulse" />
        </div>
      </div>
    );
  }

  return (
    <div className={className} style={{ height: 240, width: 240 }}>
      <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 3.5], fov: 50 }}>
        <Suspense fallback={null}>
          <CoreScene state={state} />
        </Suspense>
      </Canvas>
    </div>
  );
}
