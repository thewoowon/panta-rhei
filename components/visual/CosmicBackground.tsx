"use client";

import { Canvas } from "@react-three/fiber";
import { Stars } from "@react-three/drei";
import { Suspense, useEffect, useReducer } from "react";

function CosmicScene() {
  return (
    <>
      <color attach="background" args={["#03040a"]} />
      <ambientLight intensity={0.35} />
      <Stars
        radius={90}
        depth={48}
        count={1800}
        factor={4}
        saturation={0}
        fade
        speed={0.35}
      />
    </>
  );
}

export function CosmicBackground() {
  const [isMounted, mount] = useReducer(() => true, false);

  useEffect(() => {
    mount();
  }, []);

  if (!isMounted) return null;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10">
      <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 6], fov: 60 }}>
        <Suspense fallback={null}>
          <CosmicScene />
        </Suspense>
      </Canvas>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(124,58,237,0.22),transparent_32%),radial-gradient(circle_at_80%_30%,rgba(56,189,248,0.16),transparent_28%)]" />
      <div className="absolute inset-0 grid-layer" />
    </div>
  );
}
