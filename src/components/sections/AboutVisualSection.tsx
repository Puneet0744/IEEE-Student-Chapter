"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { RevealSection } from "@/components/motion/RevealSection";
import { ShannonWaveSculpture } from "@/components/visuals/LabVisualPlates";

export function AboutVisualSection() {
  return (
    <RevealSection
      id="about"
      className="border-b border-[#343B32]/20 bg-[#F3EFE5] py-18 text-[#171A17] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left 7 Columns: Large Animated Signal Optics Visual */}
          <div className="min-w-0 lg:col-span-7">
            <ShannonWaveSculpture />
          </div>

          {/* Right 5 Columns: Brief, Scannable Introduction */}
          <div className="min-w-0 lg:col-span-5">
            <p className="font-mono text-xs tracking-[0.2em] text-[#A4582D] uppercase">
              1948 → SRM IST • CTECH
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#171A17] sm:text-5xl">
              Theory Into Code
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#2D332B] sm:text-lg">
              Rooted in Claude Shannon&apos;s 1948 communication theory, our
              SRM IST Student Branch Chapter turns mathematical bounds into
              working algorithms.
            </p>
            <p className="mt-3 font-mono text-xs text-[#343B32]">
              &ldquo;WELCOMING NEW IDEAS AND NEW IDEOLOGIES!&rdquo;
            </p>

            <Link
              href="/about"
              className="group mt-7 inline-flex items-center gap-2 border-b border-[#171A17] pb-1 font-mono text-xs font-semibold tracking-wider text-[#171A17] uppercase transition-colors hover:border-[#C4774A] hover:text-[#A4582D]"
            >
              <span>Read Full Charter</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>
      </div>
    </RevealSection>
  );
}
