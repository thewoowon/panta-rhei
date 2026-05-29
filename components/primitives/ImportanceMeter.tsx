import { cn } from "@/lib/utils";
import { importanceLabel } from "@/lib/utils";

interface ImportanceMeterProps {
  score: number;
  showLabel?: boolean;
  className?: string;
}

export function ImportanceMeter({
  score,
  showLabel = true,
  className,
}: ImportanceMeterProps) {
  const isCritical = score >= 90;
  const isHigh = score >= 70;
  const isMedium = score >= 50;

  const barColor = isCritical
    ? "bg-danger-red shadow-[0_0_8px_rgba(251,113,133,0.6)]"
    : isHigh
      ? "bg-cosmic-cyan shadow-[0_0_8px_rgba(103,232,249,0.5)]"
      : isMedium
        ? "bg-cosmic-gold shadow-[0_0_8px_rgba(251,191,36,0.4)]"
        : "bg-slate-600";

  const labelColor = isCritical
    ? "text-danger-red"
    : isHigh
      ? "text-cosmic-cyan"
      : isMedium
        ? "text-cosmic-gold"
        : "text-slate-500";

  return (
    <div className={cn("flex items-center gap-2", className)}>
      <div className="relative h-1 w-16 overflow-hidden rounded-full bg-white/8">
        <div
          className={cn("absolute left-0 top-0 h-full rounded-full transition-all duration-500", barColor, isCritical && "animate-glow-pulse")}
          style={{ width: `${score}%` }}
        />
      </div>
      {showLabel && (
        <span className={cn("font-mono text-[10px] uppercase tracking-[0.12em]", labelColor)}>
          {importanceLabel(score)}
        </span>
      )}
    </div>
  );
}
