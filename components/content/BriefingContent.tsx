"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Sunrise, Sunset, Calendar, Zap, Send, FileText, Eye } from "lucide-react";
import ReactMarkdown from "react-markdown";
import { GlassPanel } from "@/components/primitives/GlassPanel";
import { GlowButton } from "@/components/primitives/GlowButton";
import { SystemLabel } from "@/components/primitives/SystemLabel";
import { OrbitalLoader } from "@/components/visual/OrbitalLoader";

type BriefingType = "morning" | "evening" | "weekly";

const briefingTypes = [
  { value: "morning" as const, label: "Morning Brief", icon: Sunrise, desc: "출근길 AI 흐름 요약" },
  { value: "evening" as const, label: "Evening Brief", icon: Sunset, desc: "퇴근길 정리" },
  { value: "weekly" as const, label: "Weekly Digest", icon: Calendar, desc: "주간 흐름 분석" },
];

export function BriefingContent() {
  const [selectedType, setSelectedType] = useState<BriefingType>("morning");
  const [generating, setGenerating] = useState(false);
  const [sending, setSending] = useState(false);
  const [briefingMarkdown, setBriefingMarkdown] = useState("");
  const [briefingTitle, setBriefingTitle] = useState("");

  async function handleGenerate() {
    setGenerating(true);
    try {
      const res = await fetch("/api/briefing", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: selectedType }),
      });
      const data = await res.json();
      if (data.ok) {
        setBriefingMarkdown(data.bodyMarkdown);
        setBriefingTitle(data.title);
      }
    } catch {
    } finally {
      setGenerating(false);
    }
  }

  async function handleSend() {
    if (!briefingMarkdown) return;
    setSending(true);
    try {
      await fetch("/api/email/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          subject: briefingTitle,
          markdown: briefingMarkdown,
          type: "briefing",
        }),
      });
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col gap-1"
      >
        <div className="flex items-center gap-2">
          <SystemLabel variant="active">Navigation Brief</SystemLabel>
          <div className="h-px w-24 bg-linear-to-r from-cosmic-cyan/30 to-transparent" />
        </div>
        <h1 className="font-display text-[26px] font-semibold leading-none tracking-[-0.03em] text-white lg:text-[32px]">
          Compress Flow
        </h1>
        <p className="text-[12px] text-slate-500 lg:text-[13px]">
          Synthesize today&apos;s signals into a navigation brief
        </p>
      </motion.div>

      <div className="flex flex-col gap-5 lg:grid lg:grid-cols-12">
        <div className="flex flex-col gap-4 lg:col-span-3">
          <GlassPanel className="p-4 flex flex-col gap-3">
            <SystemLabel>Brief Type</SystemLabel>
            <div className="flex flex-col gap-2">
              {briefingTypes.map(({ value, label, icon: Icon, desc }) => (
                <button
                  key={value}
                  onClick={() => setSelectedType(value)}
                  className={`flex items-start gap-3 rounded-2xl border p-3 text-left transition ${
                    selectedType === value
                      ? "border-cosmic-cyan/30 bg-cosmic-cyan/8 text-cosmic-cyan"
                      : "border-white/6 bg-white/2 text-slate-400 hover:border-white/12 hover:text-slate-200"
                  }`}
                >
                  <Icon size={15} className="mt-0.5 shrink-0" />
                  <div>
                    <div className="text-[13px] font-medium leading-snug">{label}</div>
                    <div className="text-[11px] text-slate-600 mt-0.5">{desc}</div>
                  </div>
                </button>
              ))}
            </div>
          </GlassPanel>

          <GlassPanel className="p-4 flex flex-col gap-3">
            <SystemLabel>Controls</SystemLabel>
            <GlowButton variant="primary" onClick={handleGenerate} disabled={generating}>
              {generating ? <OrbitalLoader size="sm" /> : <Zap size={13} />}
              {generating ? "Synthesizing..." : "Compress Flow"}
            </GlowButton>
            <GlowButton
              variant="secondary"
              onClick={handleSend}
              disabled={!briefingMarkdown || sending}
            >
              {sending ? <OrbitalLoader size="sm" /> : <Send size={13} />}
              {sending ? "Transmitting..." : "Transmit Briefing"}
            </GlowButton>
          </GlassPanel>
        </div>

        <div className="lg:col-span-9">
          <GlassPanel className="h-full min-h-125 p-6 flex flex-col gap-4">
            <div className="flex items-center justify-between border-b border-white/6 pb-4">
              <div className="flex items-center gap-3">
                <FileText size={16} className="text-cosmic-cyan" />
                <span className="text-[14px] font-medium text-slate-100">
                  {briefingTitle || "Navigation Brief Preview"}
                </span>
              </div>
              {briefingMarkdown && (
                <button className="flex items-center gap-1.5 rounded-full border border-white/8 px-3 py-1.5 text-[11px] text-slate-400 hover:text-slate-200 transition">
                  <Eye size={12} />
                  Email Preview
                </button>
              )}
            </div>

            {generating ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-4">
                <OrbitalLoader size="lg" />
                <div className="flex flex-col items-center gap-1 text-center">
                  <SystemLabel variant="active">Synthesizing briefing...</SystemLabel>
                  <p className="text-[12px] text-slate-600">Compressing today&apos;s AI signals into a navigation report</p>
                </div>
              </div>
            ) : briefingMarkdown ? (
              <div className="flex-1 overflow-y-auto">
                <ReactMarkdown
                  components={{
                    h1: ({ children }) => (
                      <h1 className="mb-4 font-display text-[20px] font-semibold text-white">{children}</h1>
                    ),
                    h2: ({ children }) => (
                      <h2 className="mb-2 mt-5 font-display text-[14px] font-semibold uppercase tracking-[0.08em] text-cosmic-cyan">{children}</h2>
                    ),
                    h3: ({ children }) => (
                      <h3 className="mb-1.5 mt-3 text-[13px] font-semibold text-slate-200">{children}</h3>
                    ),
                    p: ({ children }) => (
                      <p className="mb-3 text-[13px] leading-relaxed text-slate-300">{children}</p>
                    ),
                    ul: ({ children }) => (
                      <ul className="mb-3 flex flex-col gap-1.5 pl-4" style={{ listStyleType: "disc" }}>{children}</ul>
                    ),
                    ol: ({ children }) => (
                      <ol className="mb-3 flex flex-col gap-1.5 pl-4" style={{ listStyleType: "decimal" }}>{children}</ol>
                    ),
                    li: ({ children }) => (
                      <li className="text-[13px] leading-relaxed text-slate-300 [&::marker]:text-cosmic-cyan/50">{children}</li>
                    ),
                    strong: ({ children }) => (
                      <strong className="font-semibold text-slate-100">{children}</strong>
                    ),
                    em: ({ children }) => (
                      <em className="italic text-slate-400">{children}</em>
                    ),
                    a: ({ href, children }) => (
                      <a href={href} target="_blank" rel="noopener noreferrer" className="text-cosmic-cyan underline underline-offset-2 hover:text-cyan-300 transition">
                        {children}
                      </a>
                    ),
                    blockquote: ({ children }) => (
                      <blockquote className="my-3 border-l-2 border-cosmic-cyan/30 pl-4 text-[12px] text-slate-500">{children}</blockquote>
                    ),
                    code: ({ children }) => (
                      <code className="rounded bg-white/6 px-1.5 py-0.5 font-mono text-[11px] text-cosmic-cyan">{children}</code>
                    ),
                    hr: () => (
                      <hr className="my-4 border-white/8" />
                    ),
                  }}
                >
                  {briefingMarkdown}
                </ReactMarkdown>
              </div>
            ) : (
              <div className="flex flex-1 flex-col items-center justify-center gap-3 text-center">
                <div className="h-12 w-12 rounded-full border border-cosmic-violet/25 bg-cosmic-violet/10 flex items-center justify-center">
                  <FileText size={20} className="text-cosmic-violet" />
                </div>
                <div>
                  <p className="text-[14px] text-slate-400">No briefing generated.</p>
                  <p className="text-[12px] text-slate-600 mt-1">
                    Compress today&apos;s flow into a navigation brief.
                  </p>
                </div>
              </div>
            )}
          </GlassPanel>
        </div>
      </div>
    </div>
  );
}
