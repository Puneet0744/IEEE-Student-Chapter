"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef, type ReactNode } from "react";
import { fadeUp } from "@/lib/motion/variants";
import { cn } from "@/lib/utils";

interface RevealSectionProps {
  id?: string;
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function RevealSection({
  id,
  children,
  className,
  delay = 0,
}: RevealSectionProps) {
  const ref = useRef<HTMLElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 0.05 });
  const shouldReduce = useReducedMotion();

  return (
    <motion.section
      ref={ref}
      id={id}
      initial={shouldReduce ? "visible" : "hidden"}
      animate={shouldReduce || isInView ? "visible" : "hidden"}
      variants={fadeUp}
      transition={{ delay }}
      className={cn("relative", className)}
    >
      {children}
    </motion.section>
  );
}
