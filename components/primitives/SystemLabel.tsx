import { cn } from "@/lib/utils";

interface SystemLabelProps {
  children: React.ReactNode;
  className?: string;
  variant?: "default" | "active" | "dim";
}

export function SystemLabel({
  children,
  className,
  variant = "default",
}: SystemLabelProps) {
  return (
    <span
      className={cn(
        "font-mono text-[10px] uppercase tracking-[0.18em]",
        variant === "default" && "text-slate-400",
        variant === "active" && "text-cosmic-cyan",
        variant === "dim" && "text-slate-600",
        className
      )}
    >
      {children}
    </span>
  );
}
