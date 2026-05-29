"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import {
  Zap,
  Radio,
  FileText,
  PenLine,
  Archive,
  Settings,
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/", label: "Today Flow", icon: Zap, system: "T" },
  { href: "/sources", label: "Observatories", icon: Radio, system: "O" },
  { href: "/briefing", label: "Navigation Brief", icon: FileText, system: "B" },
  { href: "/write", label: "Transmit", icon: PenLine, system: "W" },
  { href: "/archive", label: "Star Map", icon: Archive, system: "A" },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="relative flex h-full w-[280px] flex-col border-r border-white/[0.06] bg-slate-950/55 backdrop-blur-2xl">
      <div className="flex h-[72px] items-center px-6 border-b border-white/[0.06]">
        <div className="flex flex-col gap-0.5">
          <span className="font-display text-[18px] font-semibold tracking-[-0.02em] text-white">
            PANTA RHEI
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-cosmic-cyan/70">
            Intelligence Navigation
          </span>
        </div>
      </div>

      <nav className="flex flex-1 flex-col gap-1 p-4">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "group relative flex items-center gap-3 rounded-[14px] px-4 py-3 transition-all duration-200",
                isActive
                  ? "bg-cyan-400/10 text-cosmic-cyan"
                  : "text-slate-400 hover:bg-white/[0.04] hover:text-slate-200"
              )}
            >
              {isActive && (
                <motion.div
                  layoutId="active-nav-beam"
                  className="absolute inset-0 rounded-[14px] border border-cosmic-cyan/25 bg-cyan-400/10 shadow-[0_0_20px_rgba(103,232,249,0.08)]"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
                />
              )}
              <Icon
                size={16}
                className={cn(
                  "relative z-10 transition-colors",
                  isActive ? "text-cosmic-cyan" : "text-slate-500 group-hover:text-slate-300"
                )}
              />
              <span className="relative z-10 text-[13px] font-medium tracking-[-0.01em]">
                {item.label}
              </span>
              <span className="relative z-10 ml-auto font-mono text-[9px] text-slate-600 group-hover:text-slate-500">
                {item.system}
              </span>
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-white/[0.06] p-4">
        <Link
          href="/settings"
          className="flex items-center gap-3 rounded-[14px] px-4 py-3 text-slate-500 transition hover:bg-white/[0.04] hover:text-slate-300"
        >
          <Settings size={16} />
          <span className="text-[13px]">Settings</span>
        </Link>
      </div>
    </aside>
  );
}
