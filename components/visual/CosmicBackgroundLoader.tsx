"use client";

import dynamic from "next/dynamic";

const CosmicBackground = dynamic(
  () =>
    import("@/components/visual/CosmicBackground").then(
      (m) => m.CosmicBackground
    ),
  { ssr: false }
);

export function CosmicBackgroundLoader() {
  return <CosmicBackground />;
}
