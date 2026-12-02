"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { EASE_EDITORIAL } from "@/lib/motion/variants";
import { cn } from "@/lib/utils";

interface AnimatedButtonProps {
  children: ReactNode;
  href?: string;
  external?: boolean;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  variant?: "copper" | "sage" | "ivory" | "ghost";
  size?: "sm" | "md" | "lg";
  icon?: "arrow" | "external" | "none";
  className?: string;
}

const VARIANT_CLASSES = {
  copper:
    "bg-[#C4774A] text-[#171A17] border-[#C4774A] hover:bg-[#D4895C] hover:border-[#D4895C] shadow-[0_10px_28px_-10px_rgba(196,119,74,0.55)]",
  sage: "bg-[#343B32] text-[#F3EFE5] border-[#A7B39A]/35 hover:border-[#C4774A] hover:bg-[#3E473C]",
  ivory:
    "bg-[#F3EFE5] text-[#171A17] border-[#F3EFE5] hover:bg-[#E7E0D1]",
  ghost:
    "bg-transparent text-[#F3EFE5] border-[#A7B39A]/28 hover:border-[#C4774A] hover:text-[#C4774A]",
} as const;

const SIZE_CLASSES = {
  sm: "px-3.5 py-2 text-xs",
  md: "px-5 py-2.5 text-sm",
  lg: "px-6 py-3.5 text-sm sm:text-base",
} as const;

export function AnimatedButton({
  children,
  href,
  external = false,
  onClick,
  type = "button",
  disabled = false,
  variant = "copper",
  size = "md",
  icon = "arrow",
  className,
}: AnimatedButtonProps) {
  const shouldReduce = useReducedMotion();

  const inner = (
    <motion.span
      whileHover={
        disabled || shouldReduce
          ? undefined
          : {
              y: -2,
              transition: { duration: 0.2, ease: EASE_EDITORIAL },
            }
      }
      whileTap={
        disabled || shouldReduce
          ? undefined
          : {
              scale: 0.97,
              transition: { duration: 0.1 },
            }
      }
      className={cn(
        "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-lg border font-medium tracking-tight transition-colors duration-200 select-none",
        VARIANT_CLASSES[variant],
        SIZE_CLASSES[size],
        disabled && "pointer-events-none opacity-50",
        className
      )}
    >
      <span className="relative z-10 inline-flex items-center gap-2">
        <span>{children}</span>
        {icon === "arrow" && (
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
        )}
        {icon === "external" && (
          <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        )}
      </span>
    </motion.span>
  );

  if (href) {
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex"
        >
          {inner}
        </a>
      );
    }
    return (
      <Link href={href} className="inline-flex">
        {inner}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className="inline-flex cursor-pointer disabled:cursor-not-allowed"
    >
      {inner}
    </button>
  );
}
