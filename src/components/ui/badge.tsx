import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type BadgeVariant = "navy" | "purple" | "neutral" | "amber" | "emerald";

const variantStyles: Record<BadgeVariant, string> = {
  navy: "bg-navy-900/10 text-navy-900 ring-navy-900/15",
  purple: "bg-purple-50 text-purple-700 ring-purple-200",
  neutral: "bg-slate-100 text-slate-600 ring-slate-200",
  amber: "bg-amber-50 text-amber-800 ring-amber-200",
  emerald: "bg-emerald-50 text-emerald-700 ring-emerald-200",
};

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

export function Badge({
  className,
  variant = "neutral",
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset",
        variantStyles[variant],
        className,
      )}
      {...props}
    />
  );
}
