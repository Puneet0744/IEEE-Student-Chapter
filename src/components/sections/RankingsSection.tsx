"use client";

import { ShieldCheck } from "lucide-react";
import { AnimatedCounter } from "@/components/motion/AnimatedCounter";
import { RevealSection } from "@/components/motion/RevealSection";
import { StaggerContainer, StaggerItem } from "@/components/motion/StaggerContainer";
import { Badge } from "@/components/ui/Badge";
import type { ChapterAchievement } from "@/types/database";

const HIGHLIGHT_NUMBERS = [
  {
    id: "nirf-univ",
    survey: "NIRF 2025",
    prefix: "#",
    numeric: 11,
    caption: "University in India",
  },
  {
    id: "nirf-engg",
    survey: "NIRF 2025",
    prefix: "#",
    numeric: 14,
    caption: "Engineering Category",
  },
  {
    id: "iirf-tn",
    survey: "IIRF 2026",
    prefix: "#",
    numeric: 1,
    caption: "Best in Tamil Nadu & South India",
  },
  {
    id: "times-25",
    survey: "Times Survey 2025",
    prefix: "No. ",
    numeric: 1,
    caption: "Top 175 Engineering Institutes",
  },
] as const;

export function RankingsSection({
  achievements,
}: {
  achievements: ChapterAchievement[];
  defaultExpanded?: boolean;
}) {
  return (
    <RevealSection
      id="rankings"
      className="border-b border-[#A7B39A]/20 bg-[#343B32] py-18 text-[#F3EFE5] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Institutional Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#F3EFE5]/15 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-[0.2em] text-[#E3A077] uppercase">
              Institutional Pedigree
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F3EFE5] sm:text-4xl">
              SRM IST — Official National Rankings
            </h2>
            <p className="mt-2 text-sm text-[#DCE1D5] sm:text-base">
              Consistently recognized among India&apos;s premier higher education
              and research universities.
            </p>
          </div>
          <Badge variant="ivory" className="w-fit px-4 py-1.5">
            <ShieldCheck className="h-3.5 w-3.5 text-[#C4774A]" />
            <span>★ NAAC A++ Accredited • UGC Category 1</span>
          </Badge>
        </div>

        {/* Open Architectural Numbers Band */}
        <StaggerContainer className="grid grid-cols-1 divide-y divide-[#F3EFE5]/15 border-b border-[#F3EFE5]/15 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {HIGHLIGHT_NUMBERS.map((item) => (
            <StaggerItem key={item.id} className="py-7 sm:px-6 lg:first:pl-0">
              <p className="font-mono text-[11px] tracking-widest text-[#E3A077] uppercase">
                {item.survey}
              </p>
              <div className="mt-3 font-display text-5xl font-bold tracking-tight text-[#F3EFE5]">
                <AnimatedCounter target={item.numeric} prefix={item.prefix} />
              </div>
              <p className="mt-2 text-sm text-[#DCE1D5]">{item.caption}</p>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Open Survey Ledger Columns (No hidden accordion!) */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {achievements.map((survey) => (
            <div
              key={survey.id}
              className="rounded-2xl border border-[#F3EFE5]/15 bg-[#171A17]/55 p-6 backdrop-blur-sm"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] tracking-widest text-[#C4774A] uppercase">
                  {survey.source_badge}
                </span>
                <span className="font-mono text-[10px] text-[#A7B39A]">
                  {survey.year}
                </span>
              </div>
              <h3 className="mt-2 font-display text-lg font-bold text-[#F3EFE5]">
                {survey.survey_name}
              </h3>
              <ul className="mt-4 space-y-2 border-t border-[#F3EFE5]/12 pt-3.5 text-xs">
                {survey.breakdown.map((row, idx) => (
                  <li
                    key={idx}
                    className="flex items-start justify-between gap-3"
                  >
                    <span className="text-[#DCE1D5]">{row.category}</span>
                    <span className="shrink-0 font-mono font-semibold text-[#E3A077]">
                      {row.rank}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </RevealSection>
  );
}
