import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface BadgeProps {
  children: ReactNode;
  variant?: "copper" | "sage" | "olive" | "ivory";
  className?: string;
}

const BADGE_STYLES = {
  copper:
    "border-[#C4774A]/45 bg-[#C4774A]/14 text-[#E3A077]",
  sage:
    "border-[#A7B39A]/35 bg-[#A7B39A]/10 text-[#A7B39A]",
  olive:
    "border-[#A7B39A]/25 bg-[#343B32]/80 text-[#F3EFE5]",
  ivory:
    "border-[#F3EFE5]/25 bg-[#F3EFE5]/10 text-[#F3EFE5]",
} as const;

export function Badge({
  children,
  variant = "sage",
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex max-w-full flex-wrap items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] font-medium tracking-wider uppercase",
        BADGE_STYLES[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
