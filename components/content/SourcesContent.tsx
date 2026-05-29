"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Radio, Circle, AlertCircle, RefreshCw } from "lucide-react";
import { GlassPanel } from "@/components/primitives/GlassPanel";
import { GlowButton } from "@/components/primitives/GlowButton";
import { SystemLabel } from "@/components/primitives/SystemLabel";
import { SourceBadge } from "@/components/primitives/SourceBadge";
import { listStagger, cardMotion } from "@/components/motion/variants";
import type { NewSource } from "@/db/schema";

type SourceSeed = Omit<NewSource, "id" | "createdAt" | "updatedAt" | "lastFetchedAt">;

interface SourcesContentProps {
  dbConnected: boolean;
  seedSources: SourceSeed[];
}

export function SourcesContent({ dbConnected, seedSources }: SourcesContentProps) {
  const [filter, setFilter] = useState<"all" | "x" | "newsletter" | "youtube">("all");

  const filtered = filter === "all"
    ? seedSources
    : seedSources.filter((s) => s.platform === filter);

  const counts = {
    all: seedSources.length,
    x: seedSources.filter((s) => s.platform === "x").length,
    newsletter: seedSources.filter((s) => s.platform === "newsletter").length,
    youtube: seedSources.filter((s) => s.platform === "youtube").length,
  };

  return (
    <div className="flex flex-col gap-6">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex items-start justify-between"
      >
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <SystemLabel variant="active">Observation Network</SystemLabel>
            <div className="h-px w-24 bg-linear-to-r from-cosmic-cyan/30 to-transparent" />
          </div>
          <h1 className="font-display text-[26px] font-semibold leading-none tracking-[-0.03em] text-white lg:text-[32px]">
            Observatories
          </h1>
          <p className="text-[12px] text-slate-500 lg:text-[13px]">
            {counts.all} active observation nodes — X, Newsletter, YouTube
          </p>
        </div>

        <GlowButton variant="primary" size="sm">
          <Plus size={13} />
          Add Observatory
        </GlowButton>
      </motion.div>

      <div className="flex items-center gap-2">
        {(["all", "x", "newsletter", "youtube"] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`rounded-full border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] transition ${
              filter === f
                ? "border-cosmic-cyan/40 bg-cosmic-cyan/10 text-cosmic-cyan"
                : "border-white/8 bg-white/4 text-slate-500 hover:text-slate-300"
            }`}
          >
            {f === "all" ? "All" : f} ({counts[f]})
          </button>
        ))}
      </div>

      {!dbConnected && (
        <GlassPanel glow="violet" className="px-4 py-3">
          <p className="text-[12px] text-slate-400">
            <span className="text-cosmic-violet font-medium">DB not connected</span>{" "}
            — showing seed sources. Connect{" "}
            <code className="font-mono text-[10px] text-cosmic-cyan">DATABASE_URL</code>{" "}
            to persist and manage sources.
          </p>
        </GlassPanel>
      )}

      <motion.div
        variants={listStagger}
        initial="initial"
        animate="animate"
        className="grid grid-cols-1 gap-3"
      >
        {filtered.map((source, i) => (
          <motion.div key={source.url} variants={cardMotion}>
            <GlassPanel interactive className="flex items-start gap-3 px-4 py-4 lg:items-center lg:gap-4 lg:px-5">
              <div className="relative flex h-10 w-10 items-center justify-center rounded-full border border-white/8 bg-white/4">
                <Radio size={16} className="text-cosmic-cyan" />
                <span className="absolute -right-1 -top-1 flex h-3 w-3 items-center justify-center rounded-full bg-cosmic-green">
                  <span className="h-1.5 w-1.5 rounded-full bg-space-black" />
                </span>
              </div>

              <div className="flex flex-1 flex-col gap-1">
                <div className="flex items-center gap-2">
                  <span className="text-[14px] font-medium text-slate-100">{source.name}</span>
                  <SourceBadge platform={source.platform as "x" | "newsletter" | "youtube" | "manual"} />
                  <span className="rounded-full border border-white/8 bg-white/4 px-2 py-0.5 font-mono text-[9px] text-slate-500 uppercase tracking-[0.1em]">
                    {source.fetchStrategy}
                  </span>
                </div>
                <span className="truncate font-mono text-[10px] text-slate-600 max-w-40 lg:max-w-xs">
                  {source.url}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex flex-col items-end gap-0.5">
                  <SystemLabel variant="dim">Priority</SystemLabel>
                  <span className="font-mono text-[12px] text-cosmic-gold">
                    {"★".repeat(source.priority ?? 3)}
                  </span>
                </div>

                <div className="flex items-center gap-1">
                  <Circle size={6} className="fill-cosmic-green text-cosmic-green" />
                  <SystemLabel variant="active">Active</SystemLabel>
                </div>

                <button className="flex h-8 w-8 items-center justify-center rounded-full text-slate-600 transition hover:bg-white/5 hover:text-slate-300">
                  <RefreshCw size={13} />
                </button>
              </div>
            </GlassPanel>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
