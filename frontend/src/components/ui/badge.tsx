import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "outline";
}

export function Badge({
  variant = "default",
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.14em]",
        variant === "outline"
          ? "border border-noir/15 bg-white/80 text-noir/80"
          : "bg-terracotta text-white",
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
