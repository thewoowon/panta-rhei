"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Filter, Archive, Star } from "lucide-react";
import { GlassPanel } from "@/components/primitives/GlassPanel";
import { GlowButton } from "@/components/primitives/GlowButton";
import { SystemLabel } from "@/components/primitives/SystemLabel";

const PLATFORM_FILTERS = ["All", "X", "Newsletter", "YouTube", "Manual"] as const;
const STATUS_FILTERS = ["All", "Saved", "Read"] as const;

export function ArchiveContent() {
  const [search, setSearch] = useState("");
  const [platform, setPlatform] = useState("All");
  const [status, setStatus] = useState("All");

  return (
    <div className="flex flex-col gap-6">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col gap-1"
      >
        <div className="flex items-center gap-2">
          <SystemLabel variant="active">Star Map</SystemLabel>
          <div className="h-px w-24 bg-linear-to-r from-cosmic-cyan/30 to-transparent" />
        </div>
        <h1 className="font-display text-[26px] font-semibold leading-none tracking-[-0.03em] text-white lg:text-[32px]">
          Archive
        </h1>
        <p className="text-[12px] text-slate-500 lg:text-[13px]">
          Past signals — constellation of absorbed intelligence
        </p>
      </motion.div>

      <GlassPanel className="p-4">
        <div className="flex flex-col gap-4">
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search signals..."
              className="w-full rounded-2xl border border-white/8 bg-white/4 py-2.5 pl-9 pr-4 text-[13px] text-slate-100 placeholder-slate-600 outline-none transition focus:border-cosmic-cyan/30 focus:bg-white/6"
            />
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2">
              <SystemLabel>Platform</SystemLabel>
              <div className="flex gap-1">
                {PLATFORM_FILTERS.map((f) => (
                  <button
                    key={f}
                    onClick={() => setPlatform(f)}
                    className={`rounded-full px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.12em] transition ${
                      platform === f
                        ? "bg-cosmic-cyan/15 text-cosmic-cyan"
                        : "text-slate-500 hover:text-slate-300"
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <SystemLabel>Status</SystemLabel>
              <div className="flex gap-1">
                {STATUS_FILTERS.map((f) => (
                  <button
                    key={f}
                    onClick={() => setStatus(f)}
                    className={`rounded-full px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.12em] transition ${
                      status === f
                        ? "bg-cosmic-gold/15 text-cosmic-gold"
                        : "text-slate-500 hover:text-slate-300"
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </GlassPanel>

      <GlassPanel glow="violet" className="flex flex-col items-center justify-center gap-4 py-20 text-center">
        <div className="relative h-20 w-20">
          <div className="absolute inset-0 rounded-full border border-cosmic-violet/20" />
          <div className="absolute inset-3 rounded-full border border-cosmic-violet/30 bg-cosmic-violet/10 flex items-center justify-center">
            <Star size={22} className="text-cosmic-violet" />
          </div>
        </div>
        <div>
          <h3 className="font-display text-[16px] font-semibold text-slate-200">
            Star Map is empty.
          </h3>
          <p className="mt-1 text-[13px] text-slate-500 max-w-sm">
            Absorbed signals will appear here as your constellation of knowledge grows.
          </p>
        </div>
      </GlassPanel>
    </div>
  );
}
