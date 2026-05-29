"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Zap, Radio, FileText, PenLine, Archive } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/", label: "Today", icon: Zap },
  { href: "/sources", label: "Sources", icon: Radio },
  { href: "/briefing", label: "Brief", icon: FileText },
  { href: "/write", label: "Write", icon: PenLine },
  { href: "/archive", label: "Archive", icon: Archive },
];

export function MobileNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 inset-x-0 z-50 border-t border-white/[0.06] bg-space-navy/80 backdrop-blur-2xl lg:hidden">
      <div className="flex items-center justify-around px-2 pb-safe">
        {navItems.map(({ href, label, icon: Icon }) => {
          const isActive = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className="relative flex flex-1 flex-col items-center gap-1 py-3"
            >
              {isActive && (
                <motion.div
                  layoutId="mobile-nav-indicator"
                  className="absolute -top-px inset-x-2 h-px bg-cosmic-cyan shadow-[0_0_8px_rgba(103,232,249,0.8)]"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
                />
              )}
              <Icon
                size={18}
                className={cn(
                  "transition-colors",
                  isActive ? "text-cosmic-cyan" : "text-slate-500"
                )}
              />
              <span
                className={cn(
                  "text-[9px] font-mono uppercase tracking-[0.12em] transition-colors",
                  isActive ? "text-cosmic-cyan" : "text-slate-600"
                )}
              >
                {label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
