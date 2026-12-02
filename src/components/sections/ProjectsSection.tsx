"use client";

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { AnimatedButton } from "@/components/motion/AnimatedButton";
import { AnimatedCard } from "@/components/motion/AnimatedCard";
import { RevealSection } from "@/components/motion/RevealSection";
import {
  BottleneckContourVisual,
  CompressionPrismVisual,
  PolarFactorGraphVisual,
} from "@/components/visuals/LabVisualPlates";
import { Badge } from "@/components/ui/Badge";
import type { ChapterProject } from "@/types/database";

export function ProjectsSection({
  projects,
  showExploreLink = true,
  compactVisual = false,
}: {
  projects: ChapterProject[];
  showExploreLink?: boolean;
  compactVisual?: boolean;
}) {
  const lead = projects[2] ?? projects[0];
  const secondary = projects.filter((p) => p.id !== lead?.id).slice(0, 2);

  if (compactVisual && lead) {
    return (
      <RevealSection
        id="projects"
        className="border-b border-[#A7B39A]/15 bg-[#1B1F1A]/85 py-18 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs tracking-[0.18em] text-[#A7B39A] uppercase">
                Code Labs
              </p>
              <h2 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-[#F3EFE5] sm:text-4xl">
                Algorithmic Tracks
              </h2>
            </div>
            <AnimatedButton href="/projects" variant="sage" size="sm">
              Explore Labs
            </AnimatedButton>
          </div>

          {/* Asymmetric 12-Col Visual Showcase */}
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            {/* Left 7 Cols: Large Bespoke Editorial Artwork */}
            <AnimatedCard className="group flex min-w-0 flex-col justify-between overflow-hidden p-0 lg:col-span-7">
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src="/assets/visuals/information-bottleneck.jpg"
                  alt={lead.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#171A17] via-[#171A17]/25 to-transparent" />
                <div className="absolute right-6 bottom-6 left-6">
                  <Badge variant="copper">{lead.domain}</Badge>
                  <h3 className="mt-2 font-display text-2xl font-bold text-[#F3EFE5] sm:text-3xl">
                    {lead.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#C2BEB3] sm:text-sm">
                    Mutual information &amp; generalization bounds in neural
                    networks.
                  </p>
                </div>
              </div>
            </AnimatedCard>

            {/* Right 5 Cols: Stacked Algorithmic Visual Plates */}
            <div className="flex min-w-0 flex-col gap-5 lg:col-span-5">
              {secondary.map((proj, idx) => (
                <AnimatedCard
                  key={proj.id}
                  className="group relative flex-1 overflow-hidden p-0"
                >
                  <div className="relative h-52 w-full sm:h-56">
                    {idx === 0 ? (
                      <PolarFactorGraphVisual />
                    ) : (
                      <CompressionPrismVisual />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#171A17] via-[#171A17]/30 to-transparent" />
                    <div className="absolute right-5 bottom-4 left-5">
                      <span className="font-mono text-[10px] tracking-widest text-[#C4774A] uppercase">
                        {proj.domain}
                      </span>
                      <h3 className="mt-0.5 font-display text-xl font-bold text-[#F3EFE5]">
                        {proj.title}
                      </h3>
                    </div>
                  </div>
                </AnimatedCard>
              ))}
            </div>
          </div>
        </div>
      </RevealSection>
    );
  }

  return (
    <RevealSection
      id="projects"
      className="border-b border-[#A7B39A]/15 bg-[#1D211C]/75 py-18 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs tracking-[0.18em] text-[#A7B39A] uppercase">
              Code Sprint Laboratory
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F3EFE5] sm:text-4xl">
              Algorithmic Implementations &amp; Simulations
            </h2>
          </div>
          {showExploreLink && (
            <AnimatedButton href="/projects" variant="sage" size="sm">
              Explore Code Labs
            </AnimatedButton>
          )}
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {projects.map((project, idx) => (
            <AnimatedCard
              key={project.id}
              className="flex flex-col overflow-hidden p-0"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#A7B39A]/15">
                {idx === 2 ? (
                  <Image
                    src="/assets/visuals/information-bottleneck.jpg"
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                ) : idx === 0 ? (
                  <PolarFactorGraphVisual />
                ) : idx === 1 ? (
                  <CompressionPrismVisual />
                ) : (
                  <BottleneckContourVisual />
                )}
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] tracking-widest text-[#C4774A] uppercase">
                      {project.domain}
                    </span>
                    <Badge variant="sage">
                      {project.status === "planned"
                        ? "Inaugural Track"
                        : project.status}
                    </Badge>
                  </div>
                  <h3 className="mt-2 font-display text-xl font-bold text-[#F3EFE5]">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#C2BEB3]">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#A7B39A]/15 pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-[#A7B39A]/25 bg-[#171A17] px-2 py-0.5 font-mono text-[10px] text-[#A7B39A]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  {project.repo_url && (
                    <a
                      href={project.repo_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-xs text-[#C4774A] hover:underline"
                    >
                      <span>Repo</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </AnimatedCard>
          ))}
        </div>
      </div>
    </RevealSection>
  );
}
