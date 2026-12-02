"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { EASE_EDITORIAL } from "@/lib/motion/variants";
import { cn } from "@/lib/utils";

interface AnimatedCardProps {
  children: ReactNode;
  className?: string;
  accent?: "copper" | "sage" | "ivory";
  interactive?: boolean;
  onClick?: () => void;
}

export function AnimatedCard({
  children,
  className,
  accent = "copper",
  interactive = true,
  onClick,
}: AnimatedCardProps) {
  const shouldReduce = useReducedMotion();

  const accentHoverClass =
    accent === "copper"
      ? "hover:border-[#C4774A]/60 hover:shadow-[0_18px_42px_-16px_rgba(196,119,74,0.28)]"
      : accent === "sage"
      ? "hover:border-[#A7B39A]/55 hover:shadow-[0_18px_42px_-16px_rgba(167,179,154,0.2)]"
      : "hover:border-[#F3EFE5]/45";

  return (
    <motion.div
      onClick={onClick}
      whileHover={
        interactive && !shouldReduce
          ? { y: -5, transition: { duration: 0.25, ease: EASE_EDITORIAL } }
          : undefined
      }
      whileTap={
        onClick && !shouldReduce
          ? { scale: 0.99, transition: { duration: 0.12 } }
          : undefined
      }
      className={cn(
        "group relative rounded-2xl border border-[#A7B39A]/18 bg-[#1E221D]/90 transition-colors duration-300",
        interactive && accentHoverClass,
        onClick && "cursor-pointer",
        className
      )}
    >
      {/* Subtle architectural corner markers */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-2.5 left-2.5 h-2 w-2 border-t border-l border-[#C4774A]/40 opacity-60 transition-opacity group-hover:opacity-100"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-2.5 bottom-2.5 h-2 w-2 border-r border-b border-[#A7B39A]/40 opacity-60 transition-opacity group-hover:opacity-100"
      />
      {children}
    </motion.div>
  );
}
