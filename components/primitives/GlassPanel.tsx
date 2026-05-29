import { cn } from "@/lib/utils";

interface GlassPanelProps extends React.HTMLAttributes<HTMLDivElement> {
  glow?: "none" | "cyan" | "violet" | "gold";
  interactive?: boolean;
}

const glowMap = {
  none: "",
  cyan: "shadow-[0_0_44px_rgba(56,189,248,0.10)]",
  violet: "shadow-[0_0_44px_rgba(167,139,250,0.12)]",
  gold: "shadow-[0_0_44px_rgba(251,191,36,0.10)]",
};

export function GlassPanel({
  className,
  glow = "cyan",
  interactive = false,
  children,
  ...props
}: GlassPanelProps) {
  return (
    <div
      className={cn(
        "cosmic-border relative overflow-hidden rounded-[24px]",
        "border border-white/8 bg-slate-950/45 backdrop-blur-2xl",
        "before:pointer-events-none before:absolute before:inset-0 before:bg-linear-to-br before:from-white/8 before:to-transparent",
        glowMap[glow],
        interactive &&
          "cursor-pointer transition duration-300 hover:-translate-y-1 hover:border-cyan-200/30 hover:bg-slate-900/55",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
