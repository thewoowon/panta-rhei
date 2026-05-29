"use client";

import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import { Zap, AlertTriangle, Cpu, Rocket, ExternalLink, PlayCircle, Mail, XIcon, type LucideIcon } from "lucide-react";
import { GlassPanel } from "@/components/primitives/GlassPanel";
import { GlowButton } from "@/components/primitives/GlowButton";
import { SystemLabel } from "@/components/primitives/SystemLabel";
import { OrbitalLoader } from "@/components/visual/OrbitalLoader";

const IntelligenceCore = dynamic(
  () => import("@/components/visual/IntelligenceCore").then((m) => m.IntelligenceCore),
  { ssr: false }
);

type CoreState = "idle" | "collecting" | "summarizing" | "transmitting" | "error";

interface FeedStats {
  signals: number;
  critical: number;
  summarized: number;
  activeSources: number;
}

interface FeedItem {
  id: string;
  platform: string;
  title: string;
  author: string | null;
  oneLine: string | null;
  summary: string | null;
  url: string;
  thumbnailUrl: string | null;
  publishedAt: string | null;
  fetchedAt: string;
  importanceScore: number;
  tags: string[];
  status: string;
}

interface TodayFlowContentProps {
  dbConnected: boolean;
}

const PLATFORM_ICON: Record<string, LucideIcon> = {
  youtube: PlayCircle,
  newsletter: Mail,
  x: XIcon,
};

const PLATFORM_COLOR: Record<string, string> = {
  youtube: "text-red-400",
  newsletter: "text-cosmic-cyan",
  x: "text-sky-400",
  manual: "text-cosmic-violet",
};

export function TodayFlowContent({ dbConnected }: TodayFlowContentProps) {
  const [coreState, setCoreState] = useState<CoreState>("idle");
  const [collecting, setCollecting] = useState(false);
  const [stats, setStats] = useState<FeedStats>({ signals: 0, critical: 0, summarized: 0, activeSources: 0 });
  const [items, setItems] = useState<FeedItem[]>([]);
  const [loadingFeed, setLoadingFeed] = useState(false);

  const fetchFeed = useCallback(async () => {
    if (!dbConnected) return;
    setLoadingFeed(true);
    try {
      const res = await fetch("/api/feed");
      if (res.ok) {
        const data = await res.json();
        setStats(data.stats);
        setItems(data.items);
      }
    } finally {
      setLoadingFeed(false);
    }
  }, [dbConnected]);

  useEffect(() => {
    fetchFeed();
  }, [fetchFeed]);

  async function handleCapture() {
    if (collecting) return;
    setCollecting(true);
    setCoreState("collecting");
    try {
      const res = await fetch("/api/collect", { method: "POST" });
      if (!res.ok) throw new Error();
      setCoreState("summarizing");
      await new Promise((r) => setTimeout(r, 800));
      await fetchFeed();
      setCoreState("idle");
    } catch {
      setCoreState("error");
      setTimeout(() => setCoreState("idle"), 2000);
    } finally {
      setCollecting(false);
    }
  }

  const stateLabel =
    coreState === "idle" ? (items.length > 0 ? "Feed Active" : "System Idle")
    : coreState === "collecting" ? "Capturing Signals..."
    : coreState === "summarizing" ? "Synthesizing..."
    : "Signal Distortion";

  const statCards = [
    { label: "Signals", value: String(stats.signals), icon: Zap, color: "text-cosmic-cyan" },
    { label: "Critical", value: String(stats.critical), icon: AlertTriangle, color: "text-danger-red" },
    { label: "AI Ready", value: String(stats.summarized), icon: Cpu, color: "text-cosmic-violet" },
    { label: "Sources", value: String(stats.activeSources), icon: Rocket, color: "text-cosmic-green" },
  ];

  return (
    <div className="flex flex-col gap-5">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col gap-1"
      >
        <div className="flex items-center gap-2">
          <SystemLabel variant="active">Today Flow</SystemLabel>
          <div className="h-px flex-1 bg-linear-to-r from-cosmic-cyan/30 to-transparent" />
        </div>
        <h1 className="font-display text-[26px] font-semibold leading-none tracking-[-0.03em] text-white lg:text-[32px]">
          AI Intelligence Feed
        </h1>
        <p className="text-[12px] text-slate-500 lg:text-[13px]">
          Capturing signals from {stats.activeSources || 16} active observatories
        </p>
      </motion.div>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {statCards.map((stat) => {
          const Icon = stat.icon;
          return (
            <GlassPanel key={stat.label} className="p-3 lg:p-4">
              <div className="mb-2 flex items-center gap-2">
                <Icon size={13} className={stat.color} />
                <SystemLabel>{stat.label}</SystemLabel>
              </div>
              <span className={`font-display text-2xl font-bold lg:text-3xl ${stat.color}`}>
                {loadingFeed ? <OrbitalLoader size="sm" /> : stat.value}
              </span>
            </GlassPanel>
          );
        })}
      </div>

      <div className="flex flex-col gap-5 lg:grid lg:grid-cols-12">
        <div className="hidden lg:col-span-3 lg:flex lg:flex-col lg:items-center lg:justify-center lg:gap-6">
          <IntelligenceCore state={coreState} className="mx-auto" />
          <div className="flex flex-col items-center gap-2 text-center">
            <SystemLabel variant={coreState === "idle" ? "dim" : "active"}>
              {stateLabel}
            </SystemLabel>
            <GlowButton variant="primary" onClick={handleCapture} disabled={collecting}>
              {collecting ? <OrbitalLoader size="sm" /> : <Zap size={13} />}
              {collecting ? "Capturing..." : "Capture Signals"}
            </GlowButton>
          </div>
        </div>

        <div className="flex items-center justify-between lg:hidden">
          <SystemLabel variant={coreState === "idle" ? "dim" : "active"}>
            {stateLabel}
          </SystemLabel>
          <GlowButton variant="primary" size="sm" onClick={handleCapture} disabled={collecting}>
            {collecting ? <OrbitalLoader size="sm" /> : <Zap size={11} />}
            {collecting ? "Capturing..." : "Capture Signals"}
          </GlowButton>
        </div>

        <div className="flex flex-col gap-4 lg:col-span-9">
          {!dbConnected ? (
            <EmptyStatePanel />
          ) : loadingFeed && items.length === 0 ? (
            <GlassPanel className="flex flex-col items-center justify-center gap-3 py-10">
              <OrbitalLoader size="lg" />
              <SystemLabel variant="dim">Loading signals...</SystemLabel>
            </GlassPanel>
          ) : items.length === 0 ? (
            <EmptyFeedPanel onCapture={handleCapture} collecting={collecting} />
          ) : (
            <FeedList items={items} />
          )}
        </div>
      </div>
    </div>
  );
}

function EmptyStatePanel() {
  return (
    <GlassPanel glow="violet" className="flex flex-col items-center justify-center gap-4 py-12 text-center lg:py-16">
      <div className="relative">
        <div className="flex h-14 w-14 items-center justify-center rounded-full border border-cosmic-violet/30 bg-cosmic-violet/10">
          <Zap size={22} className="text-cosmic-violet" />
        </div>
        <div className="absolute inset-0 animate-glow-pulse rounded-full bg-cosmic-violet/10" />
      </div>
      <div className="flex flex-col gap-1">
        <h3 className="font-display text-[15px] font-semibold text-slate-100 lg:text-[16px]">
          No database connected.
        </h3>
        <p className="max-w-xs text-[12px] text-slate-500 lg:max-w-sm lg:text-[13px]">
          Add <code className="font-mono text-[10px] text-cosmic-cyan">DATABASE_URL</code> to .env to start capturing signals.
        </p>
      </div>
    </GlassPanel>
  );
}

function EmptyFeedPanel({ onCapture, collecting }: { onCapture: () => void; collecting: boolean }) {
  return (
    <GlassPanel className="flex flex-col items-center justify-center gap-3 py-10 text-center">
      <SystemLabel variant="dim">The flow is quiet.</SystemLabel>
      <p className="text-[12px] text-slate-600">No signals in the last 24 hours.</p>
      <GlowButton variant="primary" size="sm" onClick={onCapture} disabled={collecting}>
        {collecting ? <OrbitalLoader size="sm" /> : <Zap size={11} />}
        {collecting ? "Capturing..." : "Capture Now"}
      </GlowButton>
    </GlassPanel>
  );
}

function FeedList({ items }: { items: FeedItem[] }) {
  return (
    <div className="flex flex-col gap-2">
      {items.map((item, i) => (
        <motion.div
          key={item.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: i * 0.04 }}
        >
          <FeedCard item={item} />
        </motion.div>
      ))}
    </div>
  );
}

function FeedCard({ item }: { item: FeedItem }) {
  const PlatformIcon = PLATFORM_ICON[item.platform] ?? Zap;
  const platformColor = PLATFORM_COLOR[item.platform] ?? "text-slate-400";
  const isHighImportance = item.importanceScore >= 70;

  return (
    <GlassPanel
      className={`p-4 transition-all duration-200 hover:border-white/15 ${isHighImportance ? "border-cosmic-cyan/20" : ""}`}
      interactive
    >
      <a href={item.url} target="_blank" rel="noopener noreferrer" className="flex gap-3">
        {item.thumbnailUrl && (
          <img
            src={item.thumbnailUrl}
            alt=""
            className="h-14 w-20 shrink-0 rounded-xl object-cover opacity-80"
          />
        )}
        <div className="flex min-w-0 flex-1 flex-col gap-1.5">
          <div className="flex items-center gap-2">
            <PlatformIcon size={11} className={platformColor} />
            {item.author && (
              <span className="font-mono text-[10px] text-slate-500">{item.author}</span>
            )}
            {isHighImportance && (
              <span className="rounded-full bg-cosmic-cyan/15 px-1.5 py-px font-mono text-[9px] text-cosmic-cyan">
                HIGH
              </span>
            )}
            <ExternalLink size={10} className="ml-auto shrink-0 text-slate-700" />
          </div>
          <p className="line-clamp-2 text-[13px] font-medium leading-snug text-slate-100">
            {item.title}
          </p>
          {item.oneLine && (
            <p className="line-clamp-2 text-[11px] leading-relaxed text-slate-500">
              {item.oneLine}
            </p>
          )}
          {item.tags.length > 0 && (
            <div className="flex flex-wrap gap-1 pt-0.5">
              {item.tags.slice(0, 3).map((tag) => (
                <span key={tag} className="rounded-full border border-white/8 px-2 py-px font-mono text-[9px] text-slate-600">
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </a>
    </GlassPanel>
  );
}
