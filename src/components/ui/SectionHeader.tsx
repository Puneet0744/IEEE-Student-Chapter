"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { EASE_EDITORIAL, VIEWPORT_ONCE } from "@/lib/motion/variants";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  eyebrow: string;
  code?: string;
  title: string;
  subtitle?: string;
  rightSlot?: ReactNode;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeader({
  eyebrow,
  code,
  title,
  subtitle,
  rightSlot,
  align = "left",
  className,
}: SectionHeaderProps) {
  const shouldReduce = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduce ? "visible" : "hidden"}
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      variants={{
        hidden: { opacity: 0, y: 18 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.55, ease: EASE_EDITORIAL },
        },
      }}
      className={cn(
        "mb-10 flex flex-col gap-5 md:mb-12",
        align === "center"
          ? "items-center text-center"
          : "md:flex-row md:items-end md:justify-between",
        className
      )}
    >
      <div className={cn("max-w-3xl", align === "center" && "mx-auto")}>
        <div
          className={cn(
            "mb-3 flex flex-wrap items-center gap-2.5",
            align === "center" && "justify-center"
          )}
        >
          {code && (
            <span className="rounded border border-[#C4774A]/45 bg-[#C4774A]/12 px-2 py-0.5 font-mono text-[10px] tracking-widest text-[#C4774A] uppercase">
              {code}
            </span>
          )}
          <span className="font-mono text-xs tracking-[0.18em] text-[#A7B39A] uppercase">
            {eyebrow}
          </span>
        </div>
        <h2 className="font-display text-3xl font-bold tracking-tight text-[#F3EFE5] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-3.5 text-base leading-relaxed text-[#C2BEB3] sm:text-lg">
            {subtitle}
          </p>
        )}
      </div>

      {rightSlot && <div className="shrink-0">{rightSlot}</div>}
    </motion.div>
  );
}
