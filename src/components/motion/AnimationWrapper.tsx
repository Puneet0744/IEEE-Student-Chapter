"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import {
  EASE_EDITORIAL,
  MOTION_VARIANT_MAP,
  VIEWPORT_ONCE,
  type MotionVariantName,
} from "@/lib/motion/variants";
import { cn } from "@/lib/utils";

interface AnimationWrapperProps {
  children: ReactNode;
  variant?: MotionVariantName;
  delay?: number;
  duration?: number;
  trigger?: "view" | "mount";
  className?: string;
}

export function AnimationWrapper({
  children,
  variant = "fadeUp",
  delay = 0,
  duration,
  trigger = "view",
  className,
}: AnimationWrapperProps) {
  const shouldReduce = useReducedMotion();
  const baseVariant = MOTION_VARIANT_MAP[variant];

  if (shouldReduce) {
    return <div className={className}>{children}</div>;
  }

  const transitionOverride = {
    duration: duration ?? 0.6,
    delay,
    ease: EASE_EDITORIAL,
  };

  if (trigger === "mount") {
    return (
      <motion.div
        initial="hidden"
        animate="visible"
        variants={baseVariant}
        transition={transitionOverride}
        className={cn(className)}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      variants={baseVariant}
      transition={transitionOverride}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}
