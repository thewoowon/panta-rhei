"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Eye, Save, PenLine } from "lucide-react";
import { GlassPanel } from "@/components/primitives/GlassPanel";
import { GlowButton } from "@/components/primitives/GlowButton";
import { SystemLabel } from "@/components/primitives/SystemLabel";
import { OrbitalLoader } from "@/components/visual/OrbitalLoader";

export function WriteContent() {
  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [body, setBody] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  async function handleSend(isTest: boolean) {
    if (!title || !body) return;
    setSending(true);
    try {
      const res = await fetch("/api/email/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          subject: title,
          markdown: `# ${title}\n\n${subtitle ? `*${subtitle}*\n\n` : ""}${body}`,
          type: "manual",
        }),
      });
      if (res.ok) setSent(true);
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
        className="flex items-start justify-between"
      >
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <SystemLabel variant="active">Transmission Center</SystemLabel>
            <div className="h-px w-24 bg-linear-to-r from-cosmic-cyan/30 to-transparent" />
          </div>
          <h1 className="font-display text-[26px] font-semibold leading-none tracking-[-0.03em] text-white lg:text-[32px]">
            Transmit Signal
          </h1>
          <p className="text-[12px] text-slate-500 lg:text-[13px]">Compose and send your own intelligence report</p>
        </div>
      </motion.div>

      <div className="flex flex-col gap-5 lg:grid lg:grid-cols-12">
        <div className="flex flex-col gap-4 lg:col-span-3">
          <GlassPanel className="p-4 flex flex-col gap-4">
            <SystemLabel>Metadata</SystemLabel>
            <div className="flex flex-col gap-3">
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[10px] uppercase tracking-[0.14em] text-slate-500">
                  Title
                </label>
                <input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Signal title"
                  className="rounded-xl border border-white/8 bg-white/4 px-3 py-2 text-[13px] text-slate-100 placeholder-slate-600 outline-none transition focus:border-cosmic-cyan/30 focus:bg-white/6"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[10px] uppercase tracking-[0.14em] text-slate-500">
                  Subtitle
                </label>
                <input
                  value={subtitle}
                  onChange={(e) => setSubtitle(e.target.value)}
                  placeholder="Optional subtitle"
                  className="rounded-xl border border-white/8 bg-white/4 px-3 py-2 text-[13px] text-slate-100 placeholder-slate-600 outline-none transition focus:border-cosmic-cyan/30 focus:bg-white/6"
                />
              </div>
            </div>
          </GlassPanel>

          <GlassPanel className="p-4 flex flex-col gap-3">
            <SystemLabel>Send</SystemLabel>
            <GlowButton
              variant="secondary"
              size="sm"
              onClick={() => handleSend(true)}
              disabled={!title || !body || sending}
            >
              <Eye size={12} />
              Test Send
            </GlowButton>
            <GlowButton
              variant="primary"
              onClick={() => handleSend(false)}
              disabled={!title || !body || sending}
            >
              {sending ? <OrbitalLoader size="sm" /> : <Send size={13} />}
              {sending ? "Transmitting..." : sent ? "Transmitted!" : "Transmit"}
            </GlowButton>
          </GlassPanel>
        </div>

        <div className="lg:col-span-9">
          <GlassPanel className="h-full min-h-125 flex flex-col p-1 overflow-hidden">
            <div className="flex items-center gap-2 border-b border-white/6 px-4 py-3">
              <PenLine size={14} className="text-cosmic-cyan" />
              <span className="text-[12px] text-slate-400 font-mono">Markdown Editor</span>
            </div>
            <textarea
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder={`# Your Intelligence Report\n\nWrite in markdown...\n\n## Key Points\n- Point one\n- Point two`}
              className="flex-1 resize-none bg-transparent px-6 py-4 font-mono text-[13px] leading-relaxed text-slate-200 placeholder-slate-700 outline-none"
              spellCheck={false}
            />
          </GlassPanel>
        </div>
      </div>
    </div>
  );
}
