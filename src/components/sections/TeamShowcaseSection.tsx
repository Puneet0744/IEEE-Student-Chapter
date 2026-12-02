"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Code2, ExternalLink, Quote } from "lucide-react";
import Image from "next/image";
import { useMemo, useState } from "react";
import { AnimatedButton } from "@/components/motion/AnimatedButton";
import { AnimatedCard } from "@/components/motion/AnimatedCard";
import { RevealSection } from "@/components/motion/RevealSection";
import { Badge } from "@/components/ui/Badge";
import { EASE_EDITORIAL } from "@/lib/motion/variants";
import { cn } from "@/lib/utils";
import type { TeamMember } from "@/types/database";

const EXECUTIVE_ROLES = new Set([
  "Chairman",
  "Vice Chairman",
  "Secretary",
  "Treasurer",
  "Facilitator",
]);

export function TeamShowcaseSection({
  members,
  previewMode = false,
}: {
  members: TeamMember[];
  previewMode?: boolean;
}) {
  const faculty = useMemo(
    () => members.filter((m) => m.category === "faculty"),
    [members]
  );
  const students = useMemo(
    () => members.filter((m) => m.category === "student"),
    [members]
  );

  const executiveBoard = useMemo(
    () => students.filter((s) => EXECUTIVE_ROLES.has(s.role)),
    [students]
  );

  const [visualGroup, setVisualGroup] = useState<"faculty" | "leads">(
    "faculty"
  );

  const domainTracks = useMemo(() => {
    const domains = Array.from(
      new Set(
        students
          .filter((s) => !EXECUTIVE_ROLES.has(s.role))
          .map((s) => s.domain)
      )
    );
    return ["All", ...domains];
  }, [students]);

  const [activeTrack, setActiveTrack] = useState<string>("All");
  const leadAdvisor = faculty[0];
  const convenors = faculty.slice(1);

  const displayedStudents = useMemo(() => {
    if (activeTrack === "All") return students;
    return students.filter((s) => s.domain === activeTrack);
  }, [activeTrack, students]);

  // Photography-led homepage grid (minimal text overlay, pure portrait cards)
  if (previewMode) {
    const portraits =
      visualGroup === "faculty" ? faculty : [...executiveBoard, ...students.filter((s) => !EXECUTIVE_ROLES.has(s.role)).slice(0, 3)];

    return (
      <RevealSection
        id="team"
        className="border-b border-[#A7B39A]/15 bg-[#171A17] py-18 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs tracking-[0.18em] text-[#C4774A] uppercase">
                Chapter People
              </p>
              <h2 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-[#F3EFE5] sm:text-4xl">
                Mentors &amp; Leadership
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex rounded-full border border-[#A7B39A]/22 bg-[#1D211C] p-1">
                {(
                  [
                    { key: "faculty", label: `Faculty (${faculty.length})` },
                    { key: "leads", label: `Student Board (${students.length})` },
                  ] as const
                ).map((tab) => {
                  const active = visualGroup === tab.key;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      onClick={() => setVisualGroup(tab.key)}
                      className={cn(
                        "relative cursor-pointer rounded-full px-3.5 py-1.5 font-mono text-[11px] transition-colors",
                        active
                          ? "font-semibold text-[#171A17]"
                          : "text-[#C2BEB3] hover:text-[#F3EFE5]"
                      )}
                    >
                      {active && (
                        <motion.span
                          layoutId="home-team-pill"
                          transition={{
                            type: "spring",
                            stiffness: 380,
                            damping: 32,
                          }}
                          className="absolute inset-0 rounded-full bg-[#C4774A]"
                        />
                      )}
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              <AnimatedButton href="/team" variant="ghost" size="sm">
                All {members.length} Profiles
              </AnimatedButton>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={visualGroup}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
              className="grid grid-cols-2 gap-4 lg:grid-cols-4"
            >
              {portraits.map((person) => (
                <div
                  key={person.id}
                  className="group relative aspect-[3/4] overflow-hidden rounded-2xl border border-[#A7B39A]/20 bg-[#1D211C]"
                >
                  <Image
                    src={person.image_url}
                    alt={person.full_name}
                    fill
                    sizes="(max-width: 640px) 50vw, 25vw"
                    className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#171A17] via-[#171A17]/20 to-transparent" />
                  <div className="absolute right-4 bottom-4 left-4">
                    <p className="font-mono text-[10px] tracking-wider text-[#C4774A] uppercase">
                      {person.role}
                    </p>
                    <h3 className="mt-0.5 font-display text-base font-bold text-[#F3EFE5] sm:text-lg">
                      {person.full_name}
                    </h3>
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </RevealSection>
    );
  }

  return (
    <RevealSection
      id="team"
      className="border-b border-[#A7B39A]/15 bg-[#1B1F1A]/85 py-18 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* PART 1: Faculty Mentorship Monograph Split */}
        <div className="mb-14 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {leadAdvisor && (
            <div className="min-w-0 rounded-3xl border border-[#C4774A]/35 bg-[#171A17] p-6 sm:p-8 lg:col-span-6">
              <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
                <div className="relative h-32 w-28 shrink-0 overflow-hidden rounded-2xl border border-[#C4774A]/50 bg-[#1D211C]">
                  <Image
                    src={leadAdvisor.image_url}
                    alt={leadAdvisor.full_name}
                    fill
                    sizes="112px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <Badge variant="copper">Faculty Advisor &amp; Convenor</Badge>
                  <h3 className="mt-2 font-display text-2xl font-bold text-[#F3EFE5]">
                    {leadAdvisor.full_name}
                  </h3>
                  <p className="text-xs font-medium text-[#C4774A]">
                    {leadAdvisor.designation} • {leadAdvisor.department}
                  </p>
                </div>
              </div>

              {leadAdvisor.quote && (
                <div className="mt-6 border-t border-[#A7B39A]/15 pt-5">
                  <Quote className="mb-2 h-4 w-4 text-[#C4774A]" />
                  <p className="text-sm leading-relaxed text-[#F3EFE5] italic sm:text-base">
                    &ldquo;{leadAdvisor.quote}&rdquo;
                  </p>
                  {leadAdvisor.bio && (
                    <p className="mt-3 font-mono text-[11px] text-[#A7B39A]">
                      {leadAdvisor.bio}
                    </p>
                  )}
                </div>
              )}
            </div>
          )}

          <div className="min-w-0 divide-y divide-[#A7B39A]/15 rounded-3xl border border-[#A7B39A]/20 bg-[#171A17] px-6 lg:col-span-6">
            <div className="py-4">
              <p className="font-mono text-[10px] tracking-[0.2em] text-[#A7B39A] uppercase">
                CTECH Faculty Convenors ({convenors.length})
              </p>
            </div>
            {convenors.map((mentor) => (
              <div key={mentor.id} className="flex items-start gap-4 py-4">
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-[#A7B39A]/30">
                  <Image
                    src={mentor.image_url}
                    alt={mentor.full_name}
                    fill
                    sizes="56px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-base font-bold text-[#F3EFE5]">
                      {mentor.full_name}
                    </h3>
                    <span className="font-mono text-[10px] text-[#C4774A] uppercase">
                      {mentor.role}
                    </span>
                  </div>
                  <p className="text-xs text-[#A7B39A]">
                    {mentor.designation} • {mentor.department}
                  </p>
                  {mentor.quote && (
                    <p className="mt-1.5 text-xs leading-relaxed text-[#C2BEB3] italic">
                      &ldquo;{mentor.quote}&rdquo;
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* PART 2: Student Executive & Functional Domain Directory */}
        <div>
          <div className="mb-6 flex flex-col justify-between gap-4 border-b border-[#A7B39A]/15 pb-5 lg:flex-row lg:items-center">
            <div>
              <p className="font-mono text-[10px] tracking-[0.2em] text-[#C4774A] uppercase">
                Student Chapter Governance ({students.length} Members)
              </p>
              <h3 className="mt-1 font-display text-2xl font-bold text-[#F3EFE5]">
                Executive Board &amp; Domain Heads
              </h3>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {domainTracks.map((track) => {
                const selected = activeTrack === track;
                return (
                  <button
                    key={track}
                    type="button"
                    onClick={() => setActiveTrack(track)}
                    className={cn(
                      "cursor-pointer rounded-full border px-3 py-1.5 font-mono text-[11px] transition-colors",
                      selected
                        ? "border-[#C4774A] bg-[#C4774A] font-semibold text-[#171A17]"
                        : "border-[#A7B39A]/22 bg-[#171A17] text-[#C2BEB3] hover:border-[#A7B39A]/50 hover:text-[#F3EFE5]"
                    )}
                  >
                    {track}
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTrack}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
              className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
            >
              {displayedStudents.map((member) => (
                <AnimatedCard
                  key={member.id}
                  className="flex flex-col overflow-hidden p-3.5"
                >
                  <div className="relative aspect-[4/4.3] w-full overflow-hidden rounded-xl border border-[#A7B39A]/18 bg-[#171A17]">
                    <Image
                      src={member.image_url}
                      alt={member.full_name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="mt-3.5 flex flex-1 flex-col justify-between">
                    <div>
                      <span className="font-mono text-[10px] tracking-wider text-[#C4774A] uppercase">
                        {member.domain}
                      </span>
                      <h4 className="mt-0.5 font-display text-base font-bold text-[#F3EFE5]">
                        {member.full_name}
                      </h4>
                      <p className="mt-0.5 text-xs text-[#C2BEB3]">{member.role}</p>
                    </div>

                    {(member.linkedin_url || member.github_url) && (
                      <div className="mt-3 flex gap-2 border-t border-[#A7B39A]/15 pt-2.5">
                        {member.linkedin_url && (
                          <a
                            href={member.linkedin_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-mono text-[10px] text-[#A7B39A] hover:text-[#C4774A]"
                          >
                            <ExternalLink className="h-3 w-3" />
                            <span>LinkedIn</span>
                          </a>
                        )}
                        {member.github_url && (
                          <a
                            href={member.github_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-mono text-[10px] text-[#A7B39A] hover:text-[#C4774A]"
                          >
                            <Code2 className="h-3 w-3" />
                            <span>GitHub</span>
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </AnimatedCard>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </RevealSection>
  );
}
