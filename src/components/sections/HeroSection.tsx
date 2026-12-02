"use client";

import { motion, useReducedMotion } from "framer-motion";
import dynamic from "next/dynamic";
import { AnimatedButton } from "@/components/motion/AnimatedButton";
import { EASE_EDITORIAL, lineReveal } from "@/lib/motion/variants";
import type { SiteSettings } from "@/types/database";

const ShannonLattice3D = dynamic(
  () =>
    import("@/components/motion/ShannonLattice3D").then(
      (mod) => mod.ShannonLattice3D
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[320px] w-full items-center justify-center sm:h-[420px]">
        <div className="h-48 w-48 animate-pulse rounded-full border border-[#C4774A]/35 bg-[#343B32]/20" />
      </div>
    ),
  }
);

const HEADLINE_LINES = ["IEEE Information", "Theory Society"];

export function HeroSection({ settings }: { settings: SiteSettings }) {
  const shouldReduce = useReducedMotion();

  return (
    <section className="relative flex min-h-[calc(100vh-4.5rem)] items-center overflow-hidden border-b border-[#A7B39A]/15 py-12 sm:py-16">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left 6 Columns: Striking Typography, Short Tagline & Single Explore CTA */}
          <div className="min-w-0 lg:col-span-6">
            <motion.p
              initial={shouldReduce ? undefined : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
              className="mb-4 font-mono text-xs tracking-[0.2em] text-[#C4774A] uppercase"
            >
              SRM IST • CTECH • {settings.ieee_section}
            </motion.p>

            <h1 className="font-display text-5xl font-bold tracking-tight text-[#F3EFE5] sm:text-6xl lg:text-[4.35rem] lg:leading-[1.02]">
              {HEADLINE_LINES.map((line, index) => (
                <span key={line} className="block overflow-hidden pb-1">
                  <motion.span
                    custom={index}
                    initial={shouldReduce ? "visible" : "hidden"}
                    animate="visible"
                    variants={lineReveal}
                    className={
                      index === 1
                        ? "text-copper-gradient block"
                        : "block text-[#F3EFE5]"
                    }
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              initial={shouldReduce ? undefined : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24, ease: EASE_EDITORIAL }}
              className="mt-6 max-w-lg text-base leading-relaxed text-[#C2BEB3] sm:text-xl"
            >
              Mathematical foundations meet real-world software simulations in
              communications, cryptography, and AI.
            </motion.p>

            <motion.div
              initial={shouldReduce ? undefined : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.36, ease: EASE_EDITORIAL }}
              className="mt-9"
            >
              <AnimatedButton href="#about" variant="copper" size="lg">
                Explore Chapter
              </AnimatedButton>
            </motion.div>
          </div>

          {/* Right 6 Columns: Large Frameless 3D Geometric Monument */}
          <motion.div
            initial={shouldReduce ? undefined : { opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.18, ease: EASE_EDITORIAL }}
            className="min-w-0 lg:col-span-6"
          >
            <div className="relative flex min-h-[340px] items-center justify-center sm:min-h-[440px]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-6 rounded-full bg-[radial-gradient(circle,rgba(196,119,74,0.16)_0%,rgba(52,59,50,0.1)_48%,transparent_72%)] blur-2xl"
              />
              <div className="w-full scale-105 sm:scale-115">
                <ShannonLattice3D />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
