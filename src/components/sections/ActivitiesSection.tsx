"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { AnimatedButton } from "@/components/motion/AnimatedButton";
import { RevealSection } from "@/components/motion/RevealSection";
import { Badge } from "@/components/ui/Badge";
import { EASE_EDITORIAL } from "@/lib/motion/variants";
import { cn } from "@/lib/utils";
import type { ChapterActivity } from "@/types/database";

export function ActivitiesSection({
  activities,
  showExploreLink = true,
}: {
  activities: ChapterActivity[];
  showExploreLink?: boolean;
}) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const current = activities[selectedIndex] ?? activities[0];

  if (!current) return null;

  return (
    <RevealSection
      id="difference"
      className="border-b border-[#A7B39A]/15 bg-[#171A17] py-18 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs tracking-[0.18em] text-[#C4774A] uppercase">
              Operational Architecture
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F3EFE5] sm:text-4xl">
              What We Do: Four Core Student Initiatives
            </h2>
          </div>
          {showExploreLink && (
            <AnimatedButton href="/activities" variant="sage" size="sm">
              Full Track Breakdown
            </AnimatedButton>
          )}
        </div>

        {/* Interactive Split Stepper Dossier */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left 5 Columns: Interactive Index Rows */}
          <div className="min-w-0 divide-y divide-[#A7B39A]/15 border-y border-[#A7B39A]/15 lg:col-span-5">
            {activities.map((item, idx) => {
              const active = idx === selectedIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  className={cn(
                    "group flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left transition-colors",
                    active ? "text-[#F3EFE5]" : "text-[#C2BEB3] hover:text-[#F3EFE5]"
                  )}
                >
                  <div className="flex items-center gap-4">
                    <span
                      className={cn(
                        "font-mono text-xl font-bold transition-colors",
                        active ? "text-[#C4774A]" : "text-[#A7B39A]/55"
                      )}
                    >
                      {item.pillar_number}
                    </span>
                    <div>
                      <span className="block font-mono text-[10px] tracking-widest text-[#A7B39A] uppercase">
                        {item.domain_tag}
                      </span>
                      <span className="font-display text-lg font-bold">
                        {item.title}
                      </span>
                    </div>
                  </div>

                  <span
                    className={cn(
                      "h-2.5 w-2.5 shrink-0 rounded-full transition-all",
                      active
                        ? "scale-110 bg-[#C4774A]"
                        : "bg-[#343B32] group-hover:bg-[#A7B39A]"
                    )}
                  />
                </button>
              );
            })}
          </div>

          {/* Right 7 Columns: Active Dossier Canvas */}
          <div className="min-w-0 lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -12 }}
                transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
                className="flex h-full flex-col justify-between rounded-3xl border border-[#C4774A]/35 bg-gradient-to-br from-[#232822] to-[#171A17] p-7 sm:p-10"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <Badge variant="copper">
                      Pillar {current.pillar_number} • {current.domain_tag}
                    </Badge>
                    <span className="font-mono text-xs text-[#A7B39A]">
                      {current.track_label}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-2xl font-bold text-[#F3EFE5] sm:text-3xl">
                    {current.title}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-[#C2BEB3]">
                    {current.summary}
                  </p>
                </div>

                <div className="mt-8 grid gap-3 border-t border-[#A7B39A]/15 pt-6 sm:grid-cols-1">
                  {current.bullets.map((bullet, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-3 rounded-xl border border-[#A7B39A]/15 bg-[#171A17]/80 px-4 py-3 text-sm text-[#F3EFE5]"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#C4774A]" />
                      <span>{bullet}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </RevealSection>
  );
}
