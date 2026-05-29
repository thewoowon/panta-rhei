import { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface GlowButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "danger" | "gold";
  size?: "sm" | "md" | "lg";
}

export function GlowButton({
  className,
  variant = "primary",
  size = "md",
  children,
  ...props
}: GlowButtonProps) {
  return (
    <button
      className={cn(
        "group relative inline-flex items-center justify-center overflow-hidden rounded-full",
        "font-mono uppercase tracking-[0.18em] transition duration-300 active:scale-[0.98]",
        "disabled:cursor-not-allowed disabled:opacity-40",
        size === "sm" && "h-8 px-4 text-[11px]",
        size === "md" && "h-10 px-5 text-[12px]",
        size === "lg" && "h-12 px-6 text-[13px]",
        variant === "primary" &&
          "border border-cyan-200/35 bg-cyan-300/10 text-cyan-100 shadow-[0_0_32px_rgba(56,189,248,0.18)] hover:bg-cyan-300/15",
        variant === "secondary" &&
          "border border-white/10 bg-white/5 text-slate-200 hover:bg-white/10",
        variant === "danger" &&
          "border border-rose-300/30 bg-rose-400/10 text-rose-100 hover:bg-rose-400/15",
        variant === "gold" &&
          "border border-yellow-300/30 bg-yellow-400/10 text-yellow-100 hover:bg-yellow-400/15",
        className
      )}
      {...props}
    >
      <span className="absolute inset-0 translate-x-[-120%] bg-linear-to-r from-transparent via-white/20 to-transparent transition duration-700 group-hover:translate-x-[120%]" />
      <span className="relative flex items-center gap-2">{children}</span>
    </button>
  );
}
