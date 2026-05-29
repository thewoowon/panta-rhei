import { cn } from "@/lib/utils";

interface OrbitalLoaderProps {
  className?: string;
  size?: "sm" | "md" | "lg";
}

export function OrbitalLoader({ className, size = "md" }: OrbitalLoaderProps) {
  const dim = size === "sm" ? "h-8 w-8" : size === "lg" ? "h-16 w-16" : "h-12 w-12";
  const dot = size === "sm" ? "h-1.5 w-1.5" : size === "lg" ? "h-3 w-3" : "h-2 w-2";

  return (
    <div className={cn("relative", dim, className)}>
      <div className="absolute inset-0 rounded-full border border-cyan-200/20" />
      <div className="absolute inset-1 animate-[orbit-spin_3s_linear_infinite] rounded-full border-t border-cosmic-cyan/80" />
      <div className="absolute inset-2 animate-[orbit-spin_5s_linear_infinite_reverse] rounded-full border-r border-cosmic-violet/70" />
      <div
        className={cn(
          "absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cosmic-cyan shadow-[0_0_18px_rgba(103,232,249,0.9)]",
          dot
        )}
      />
    </div>
  );
}
