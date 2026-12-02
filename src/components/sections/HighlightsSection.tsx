"use client";

import { BookOpen, Code2, Globe2, Microscope, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { AnimatedCard } from "@/components/motion/AnimatedCard";
import { AnimatedCounter } from "@/components/motion/AnimatedCounter";
import { RevealSection } from "@/components/motion/RevealSection";
import { StaggerContainer, StaggerItem } from "@/components/motion/StaggerContainer";
import { Badge } from "@/components/ui/Badge";

const VERIFIED_METRICS = [
  { prefix: "#", target: 11, label: "NIRF 2025 University" },
  { prefix: "#", target: 14, label: "NIRF 2025 Engineering" },
  { prefix: "#", target: 1, label: "IIRF 2026 Tamil Nadu" },
  { prefix: "No. ", target: 1, label: "Times Survey 2025" },
] as const;

const VISUAL_PILLARS = [
  {
    code: "01",
    title: "Research Mentorship",
    caption: "CTECH faculty manuscript guidance",
    icon: Microscope,
  },
  {
    code: "02",
    title: "Peer Reading Circles",
    caption: "Landmark paper proofs & debates",
    icon: BookOpen,
  },
  {
    code: "03",
    title: "IEEE Madras Network",
    caption: "State symposia & guest lectures",
    icon: Globe2,
  },
  {
    code: "04",
    title: "Algorithmic Sprints",
    caption: "Polar, LDPC & Python/C++ labs",
    icon: Code2,
  },
] as const;

export function HighlightsSection() {
  return (
    <RevealSection
      id="highlights"
      className="border-b border-[#A7B39A]/20 bg-[#343B32] py-16 text-[#F3EFE5] sm:py-22"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Row: Verified SRM IST Rankings with Animated Counters */}
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-[#F3EFE5]/15 pb-6">
          <div>
            <p className="font-mono text-xs tracking-[0.18em] text-[#E3A077] uppercase">
              Institutional Standing &amp; Chapter Focus
            </p>
            <h2 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-[#F3EFE5] sm:text-4xl">
              SRM IST Pedigree &amp; Core Pillars
            </h2>
          </div>
          <Link href="/achievements">
            <Badge variant="ivory" className="px-4 py-1.5 hover:border-[#C4774A]">
              <ShieldCheck className="h-3.5 w-3.5 text-[#C4774A]" />
              <span>NAAC A++ • UGC Category 1</span>
            </Badge>
          </Link>
        </div>

        <StaggerContainer className="grid grid-cols-2 divide-x divide-[#F3EFE5]/15 border-b border-[#F3EFE5]/15 pb-10 lg:grid-cols-4">
          {VERIFIED_METRICS.map((item) => (
            <StaggerItem key={item.label} className="px-3 py-3 sm:px-6 first:pl-0">
              <div className="font-display text-4xl font-bold tracking-tight text-[#F3EFE5] sm:text-5xl">
                <AnimatedCounter target={item.target} prefix={item.prefix} />
              </div>
              <p className="mt-1.5 font-mono text-[11px] tracking-wider text-[#DCE1D5] uppercase">
                {item.label}
              </p>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Bottom Row: 4 Visual Activity Tiles */}
        <StaggerContainer className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {VISUAL_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <StaggerItem key={pillar.code}>
                <Link href="/activities" className="block h-full">
                  <AnimatedCard className="flex h-full flex-col justify-between bg-[#171A17]/85 p-5">
                    <div className="flex items-center justify-between">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#C4774A]/45 bg-[#C4774A]/14 text-[#C4774A]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="font-mono text-sm font-bold text-[#A7B39A]">
                        {pillar.code}
                      </span>
                    </div>
                    <div className="mt-6">
                      <h3 className="font-display text-lg font-bold text-[#F3EFE5]">
                        {pillar.title}
                      </h3>
                      <p className="mt-1 text-xs text-[#C2BEB3]">
                        {pillar.caption}
                      </p>
                    </div>
                  </AnimatedCard>
                </Link>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </RevealSection>
  );
}
