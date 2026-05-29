import { cn } from "@/lib/utils";

type Platform = "x" | "newsletter" | "youtube" | "manual";

interface SourceBadgeProps {
  platform: Platform;
  name?: string;
  className?: string;
}

const platformConfig: Record<Platform, { label: string; style: string }> = {
  x: {
    label: "X",
    style: "border-cyan-400/40 bg-cyan-400/10 text-cyan-200",
  },
  newsletter: {
    label: "Newsletter",
    style: "border-violet-400/40 bg-violet-400/10 text-violet-200",
  },
  youtube: {
    label: "YouTube",
    style: "border-rose-400/30 bg-rose-400/8 text-rose-200",
  },
  manual: {
    label: "Manual",
    style: "border-yellow-400/40 bg-yellow-400/10 text-yellow-200",
  },
};

export function SourceBadge({ platform, name, className }: SourceBadgeProps) {
  const config = platformConfig[platform];

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border px-2 py-0.5",
        "font-mono text-[10px] uppercase tracking-[0.14em]",
        config.style,
        className
      )}
    >
      {name || config.label}
    </span>
  );
}
