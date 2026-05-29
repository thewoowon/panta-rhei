"use client";

import { useState } from "react";
import { ExternalLink, Bookmark, CheckCheck, Plus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { GlassPanel } from "@/components/primitives/GlassPanel";
import { SourceBadge } from "@/components/primitives/SourceBadge";
import { ImportanceMeter } from "@/components/primitives/ImportanceMeter";
import { GlowButton } from "@/components/primitives/GlowButton";
import { cn } from "@/lib/utils";
import { formatRelativeTime } from "@/lib/utils";
import type { ContentItem } from "@/db/schema";

interface SignalCardProps {
  item: ContentItem;
  sourceName?: string;
  onRead?: (id: string) => void;
  onSave?: (id: string) => void;
  delay?: number;
}

export function SignalCard({
  item,
  sourceName,
  onRead,
  onSave,
  delay = 0,
}: SignalCardProps) {
  const [status, setStatus] = useState(item.status);
  const [saved, setSaved] = useState(status === "saved");
  const isCritical = item.importanceScore >= 90;

  async function handleRead() {
    setStatus("read");
    onRead?.(item.id);
  }

  async function handleSave() {
    setSaved(true);
    setStatus("saved");
    onSave?.(item.id);
  }

  const platform = item.platform as "x" | "newsletter" | "youtube" | "manual";

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 24, scale: 0.98, filter: "blur(8px)" }}
      animate={{ opacity: status === "read" ? 0.4 : 1, y: 0, scale: 1, filter: "blur(0px)" }}
      exit={{ opacity: 0, y: -8, scale: 0.96, filter: "blur(8px)" }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay }}
      whileHover={status !== "read" ? { y: -4 } : {}}
    >
      <GlassPanel
        className={cn(
          "p-4 transition-all duration-300",
          isCritical && "border-danger-red/25 shadow-[0_0_32px_rgba(251,113,133,0.08)]",
          saved && "border-cosmic-gold/25",
          status === "read" && "opacity-40"
        )}
      >
        {isCritical && (
          <div className="absolute left-0 top-0 h-full w-0.5 rounded-l-[24px] bg-linear-to-b from-danger-red/80 via-danger-red/40 to-transparent" />
        )}

        <div className="mb-3 flex items-start justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <SourceBadge platform={platform} name={sourceName} />
            {item.tags.slice(0, 2).map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/8 bg-white/4 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-slate-500"
              >
                {tag}
              </span>
            ))}
          </div>
          {item.publishedAt && (
            <span className="shrink-0 font-mono text-[10px] text-slate-600">
              {formatRelativeTime(new Date(item.publishedAt))}
            </span>
          )}
        </div>

        <h3
          className={cn(
            "mb-1.5 font-display text-[14px] font-semibold leading-snug tracking-[-0.01em]",
            isCritical ? "text-white" : "text-slate-100"
          )}
        >
          {item.title}
        </h3>

        {item.oneLine && (
          <p className="mb-3 text-[12px] leading-relaxed text-slate-400">
            {item.oneLine}
          </p>
        )}

        <div className="flex items-center justify-between">
          <ImportanceMeter score={item.importanceScore} />

          <div className="flex items-center gap-1">
            <button
              onClick={handleSave}
              className={cn(
                "flex h-7 w-7 items-center justify-center rounded-full transition",
                saved
                  ? "text-cosmic-gold"
                  : "text-slate-600 hover:bg-white/5 hover:text-slate-300"
              )}
            >
              <Bookmark size={12} fill={saved ? "currentColor" : "none"} />
            </button>

            <button
              onClick={() => window.open(item.url, "_blank")}
              className="flex h-7 w-7 items-center justify-center rounded-full text-slate-600 transition hover:bg-white/5 hover:text-slate-300"
            >
              <ExternalLink size={12} />
            </button>

            {status !== "read" && (
              <GlowButton variant="secondary" size="sm" onClick={handleRead}>
                <CheckCheck size={11} />
                Absorbed
              </GlowButton>
            )}
          </div>
        </div>
      </GlassPanel>
    </motion.div>
  );
}
