"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, BookOpen, Cpu, Lock, Radio, Sigma } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { RevealSection } from "@/components/motion/RevealSection";
import { SCIENTIFIC_SCOPE_AREAS, SHANNON_LEGACY } from "@/data/ieee-srm-seed";
import { EASE_EDITORIAL } from "@/lib/motion/variants";
import { cn } from "@/lib/utils";

const SCOPE_META = {
  foundations: {
    icon: Sigma,
    formula: "H(X) = -Σ p(x) log₂ p(x)",
    application:
      "Lossless compression, Huffman & arithmetic encoders, and channel-capacity limits.",
  },
  "ai-learning": {
    icon: Cpu,
    formula: "L = I(X; T) - β · I(T; Y)",
    application:
      "Quantifying deep neural network representation efficiency, cross-entropy, and generalization.",
  },
  security: {
    icon: Lock,
    formula: "I(M; C) = 0",
    application:
      "Information-theoretic secrecy over wiretap channels and post-quantum resilience.",
  },
  communications: {
    icon: Radio,
    formula: "C = B · log₂(1 + S / N)",
    application:
      "5G/6G cellular physical layers, polar/LDPC codes, and massive MIMO throughput bounds.",
  },
} as const;

export function MissionAndScopeSection() {
  const [activeId, setActiveId] = useState<string>(SCIENTIFIC_SCOPE_AREAS[0].id);

  const activeArea =
    SCIENTIFIC_SCOPE_AREAS.find((a) => a.id === activeId) ??
    SCIENTIFIC_SCOPE_AREAS[0];
  const activeMeta = SCOPE_META[activeArea.id];
  const ActiveIcon = activeMeta.icon;

  return (
    <RevealSection
      id="about"
      className="border-b border-[#343B32]/20 bg-[#F3EFE5] py-18 text-[#171A17] sm:py-26"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Editorial Masthead on Warm Ivory */}
        <div className="mb-12 flex flex-col justify-between gap-6 border-b border-[#171A17]/15 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <div className="mb-3 flex items-center gap-2.5 font-mono text-xs tracking-[0.2em] text-[#A4582D] uppercase">
              <BookOpen className="h-3.5 w-3.5" />
              <span>Academic Manifesto // CTECH Charter</span>
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#171A17] sm:text-5xl">
              Where Mathematical Foundations Meet Computational Practice
            </h2>
          </div>
          <div className="shrink-0 font-mono text-xs text-[#343B32]">
            <p className="font-semibold text-[#171A17]">
              School of Computing • SRM IST
            </p>
            <p>Dept. of Computing Technologies (CTECH)</p>
          </div>
        </div>

        {/* Split Composition: Left 1948 Essay + Right Interactive Obsidian Lab Console */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left 5 Columns: 1948 Open Monograph Essay */}
          <div className="min-w-0 space-y-6 lg:col-span-5">
            <div className="flex items-baseline gap-4 border-b border-[#171A17]/15 pb-5">
              <span className="font-display text-6xl font-bold tracking-tighter text-[#C4774A] sm:text-7xl">
                {SHANNON_LEGACY.year}
              </span>
              <div>
                <p className="font-mono text-[10px] tracking-widest text-[#343B32] uppercase">
                  {SHANNON_LEGACY.author}
                </p>
                <p className="font-display text-lg font-bold text-[#171A17]">
                  &ldquo;{SHANNON_LEGACY.paperTitle}&rdquo;
                </p>
              </div>
            </div>

            <div className="space-y-4 text-sm leading-relaxed text-[#2B302A] sm:text-base">
              {SHANNON_LEGACY.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            <div className="space-y-2.5 border-t border-[#171A17]/15 pt-5">
              <p className="font-mono text-[11px] font-semibold tracking-wider text-[#A4582D] uppercase">
                Chapter Academic Pillars
              </p>
              <ul className="space-y-2 text-xs leading-relaxed text-[#171A17] sm:text-sm">
                <li>
                  <strong>Theory-to-Code:</strong> Pairing Claude Shannon&apos;s
                  mathematical theorems with Python &amp; C++ implementations.
                </li>
                <li>
                  <strong>Faculty Guidance:</strong> Direct research paper
                  formulation and mentorship by CTECH professors.
                </li>
                <li>
                  <strong>IEEE Madras Network:</strong> Access to state-wide
                  technical symposiums, colloquiums, and distinguished lectures.
                </li>
              </ul>
            </div>
          </div>

          {/* Right 7 Columns: Interactive Theorem-to-Code Research Console */}
          <div className="min-w-0 lg:col-span-7">
            <div className="overflow-hidden rounded-3xl border border-[#171A17] bg-[#171A17] p-6 text-[#F3EFE5] shadow-2xl sm:p-8">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#A7B39A]/18 pb-4">
                <div>
                  <p className="font-mono text-[10px] tracking-[0.18em] text-[#C4774A] uppercase">
                    Core Scientific Scope Explorer
                  </p>
                  <p className="mt-0.5 text-xs text-[#C2BEB3]">
                    Select a research track to inspect its mathematical bounds and
                    lab topics
                  </p>
                </div>
                <Link
                  href="/activities"
                  className="inline-flex items-center gap-1 font-mono text-[11px] text-[#A7B39A] hover:text-[#C4774A]"
                >
                  <span>All Tracks</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              {/* Interactive Track Selector Pills */}
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {SCIENTIFIC_SCOPE_AREAS.map((area) => {
                  const selected = area.id === activeId;
                  return (
                    <button
                      key={area.id}
                      type="button"
                      onClick={() => setActiveId(area.id)}
                      className={cn(
                        "relative cursor-pointer rounded-xl border px-3 py-2.5 text-left transition-colors",
                        selected
                          ? "border-[#C4774A] text-[#171A17]"
                          : "border-[#A7B39A]/18 bg-[#1E221D] text-[#C2BEB3] hover:border-[#A7B39A]/45 hover:text-[#F3EFE5]"
                      )}
                    >
                      {selected && (
                        <motion.span
                          layoutId="scope-console-active"
                          transition={{
                            type: "spring",
                            stiffness: 380,
                            damping: 32,
                          }}
                          className="absolute inset-0 rounded-[10px] bg-[#C4774A]"
                        />
                      )}
                      <span className="relative z-10 block font-mono text-[10px] opacity-80">
                        {area.index} {"//"} {area.category}
                      </span>
                      <span className="relative z-10 mt-0.5 block truncate font-display text-xs font-bold">
                        {area.title}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Animated Active Track Dossier */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeArea.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
                  className="mt-6 rounded-2xl border border-[#A7B39A]/20 bg-[#1D211C] p-6"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#C4774A]/45 bg-[#C4774A]/15 text-[#C4774A]">
                        <ActiveIcon className="h-5 w-5" />
                      </div>
                      <div>
                        <span className="font-mono text-[10px] tracking-widest text-[#A7B39A] uppercase">
                          Track {activeArea.index} • {activeArea.category}
                        </span>
                        <h3 className="font-display text-2xl font-bold text-[#F3EFE5]">
                          {activeArea.title}
                        </h3>
                      </div>
                    </div>

                    <code className="rounded-lg border border-[#C4774A]/35 bg-[#171A17] px-3 py-1.5 font-mono text-xs text-[#E3A077]">
                      {activeMeta.formula}
                    </code>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#F3EFE5]">
                    {activeArea.description}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#C2BEB3]">
                    {activeMeta.application}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2 border-t border-[#A7B39A]/15 pt-4">
                    {activeArea.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-[#A7B39A]/30 bg-[#171A17] px-3 py-1 font-mono text-[11px] text-[#A7B39A]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </RevealSection>
  );
}
