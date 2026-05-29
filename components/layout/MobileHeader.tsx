"use client";

import { useState } from "react";
import { RefreshCw, Menu } from "lucide-react";
import { OrbitalLoader } from "@/components/visual/OrbitalLoader";

interface MobileHeaderProps {
  onCollect?: () => Promise<void>;
}

export function MobileHeader({ onCollect }: MobileHeaderProps) {
  const [collecting, setCollecting] = useState(false);

  async function handleCollect() {
    setCollecting(true);
    try {
      await onCollect?.();
    } finally {
      setTimeout(() => setCollecting(false), 2000);
    }
  }

  return (
    <header className="flex h-14 items-center justify-between border-b border-white/[0.06] bg-space-navy/60 px-4 backdrop-blur-xl lg:hidden">
      <div className="flex flex-col gap-0">
        <span className="font-display text-[14px] font-semibold tracking-[-0.02em] text-white">
          PANTA RHEI
        </span>
        <span className="font-mono text-[8px] uppercase tracking-[0.2em] text-cosmic-cyan/60">
          Intelligence Nav
        </span>
      </div>

      <button
        onClick={handleCollect}
        disabled={collecting}
        className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-400 transition hover:text-cosmic-cyan disabled:opacity-40"
      >
        {collecting ? <OrbitalLoader size="sm" /> : <RefreshCw size={14} />}
      </button>
    </header>
  );
}
