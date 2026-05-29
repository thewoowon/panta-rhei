"use client";

import { useState } from "react";
import { RefreshCw, FileText, Send, Clock } from "lucide-react";
import { GlowButton } from "@/components/primitives/GlowButton";
import { OrbitalLoader } from "@/components/visual/OrbitalLoader";
import { formatDate } from "@/lib/utils";

interface HeaderProps {
  lastSyncedAt?: Date | null;
  onCollect?: () => void;
  onGenerateBriefing?: () => void;
  onSendEmail?: () => void;
}

export function Header({
  lastSyncedAt,
  onCollect,
  onGenerateBriefing,
  onSendEmail,
}: HeaderProps) {
  const [collecting, setCollecting] = useState(false);

  async function handleCollect() {
    setCollecting(true);
    try {
      await onCollect?.();
    } finally {
      setTimeout(() => setCollecting(false), 2000);
    }
  }

  const now = new Date();

  return (
    <header className="flex h-[72px] items-center justify-between border-b border-white/[0.06] bg-slate-950/40 px-6 backdrop-blur-xl">
      <div className="flex items-center gap-4">
        <div className="flex flex-col gap-0.5">
          <span className="font-display text-[15px] font-medium text-slate-100">
            {formatDate(now)}
          </span>
          {lastSyncedAt ? (
            <span className="flex items-center gap-1.5 font-mono text-[10px] text-slate-500">
              <Clock size={9} />
              Last captured:{" "}
              {lastSyncedAt.toLocaleTimeString("ko-KR", { hour: "2-digit", minute: "2-digit" })}
            </span>
          ) : (
            <span className="font-mono text-[10px] text-slate-600">
              No signals captured yet
            </span>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2">
        <GlowButton
          variant="secondary"
          size="sm"
          onClick={handleCollect}
          disabled={collecting}
        >
          {collecting ? (
            <OrbitalLoader size="sm" />
          ) : (
            <RefreshCw size={12} />
          )}
          {collecting ? "Capturing..." : "Capture Signals"}
        </GlowButton>

        <GlowButton variant="secondary" size="sm" onClick={onGenerateBriefing}>
          <FileText size={12} />
          Compress Flow
        </GlowButton>

        <GlowButton variant="primary" size="sm" onClick={onSendEmail}>
          <Send size={12} />
          Transmit Briefing
        </GlowButton>
      </div>
    </header>
  );
}
