"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  Calendar,
  CalendarPlus,
  Download,
  Expand,
  MapPin,
  UserCheck,
} from "lucide-react";
import Image from "next/image";
import { useMemo, useState } from "react";
import { AnimatedButton } from "@/components/motion/AnimatedButton";
import { AnimatedCard } from "@/components/motion/AnimatedCard";
import { LightboxModal } from "@/components/motion/ImageReveal";
import { RevealSection } from "@/components/motion/RevealSection";
import { Badge } from "@/components/ui/Badge";
import { EASE_EDITORIAL } from "@/lib/motion/variants";
import {
  buildGoogleCalendarUrl,
  buildIcsContent,
  cn,
  formatEventDate,
  getEventDisplayStatus,
} from "@/lib/utils";
import type { ChapterEvent, EventDisplayStatus } from "@/types/database";

type FilterOption = "all" | EventDisplayStatus;

export function EventsShowcaseSection({
  events,
  showAllLink = true,
  compactVisual = false,
}: {
  events: ChapterEvent[];
  showAllLink?: boolean;
  compactVisual?: boolean;
}) {
  const [filter, setFilter] = useState<FilterOption>("all");
  const [lightboxEvent, setLightboxEvent] = useState<ChapterEvent | null>(null);

  const enriched = useMemo(
    () =>
      events.map((evt) => ({
        ...evt,
        computedStatus: getEventDisplayStatus(evt),
      })),
    [events]
  );

  const counts = useMemo(
    () => ({
      all: enriched.length,
      upcoming: enriched.filter((e) => e.computedStatus === "upcoming").length,
      ongoing: enriched.filter((e) => e.computedStatus === "ongoing").length,
      completed: enriched.filter((e) => e.computedStatus === "completed")
        .length,
    }),
    [enriched]
  );

  const filtered = useMemo(
    () =>
      filter === "all"
        ? enriched
        : enriched.filter((e) => e.computedStatus === filter),
    [enriched, filter]
  );

  const handleDownloadIcs = (event: ChapterEvent) => {
    const ics = buildIcsContent({
      slug: event.slug,
      title: event.title,
      startsAt: event.starts_at,
      endsAt: event.ends_at,
      venue: event.venue,
      description: event.description,
      chiefGuest: event.chief_guest,
      theme: event.theme,
    });
    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${event.slug}.ics`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  if (compactVisual) {
    const heroEvent = enriched[0];
    if (!heroEvent) return null;

    return (
      <RevealSection
        id="events"
        className="border-b border-[#A7B39A]/15 bg-[#171A17] py-18 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs tracking-[0.18em] text-[#C4774A] uppercase">
                Featured Program
              </p>
              <h2 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-[#F3EFE5] sm:text-4xl">
                Chapter Events
              </h2>
            </div>
            <AnimatedButton href="/events" variant="ghost" size="sm">
              All Events
            </AnimatedButton>
          </div>

          <AnimatedCard className="overflow-hidden p-0">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {heroEvent.poster_url && (
                <button
                  type="button"
                  onClick={() => setLightboxEvent(heroEvent)}
                  aria-label={`Inspect poster for ${heroEvent.title}`}
                  className="group relative min-h-[340px] w-full min-w-0 cursor-zoom-in overflow-hidden bg-[#121512] lg:col-span-6 lg:min-h-[440px]"
                >
                  <Image
                    src={heroEvent.poster_url}
                    alt={`${heroEvent.title} Poster`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#171A17]/80 via-transparent to-transparent" />
                  <span className="absolute right-4 bottom-4 inline-flex items-center gap-1.5 rounded-full border border-[#C4774A]/50 bg-[#171A17]/90 px-3.5 py-1.5 font-mono text-[11px] text-[#C4774A] backdrop-blur-sm">
                    <Expand className="h-3.5 w-3.5" />
                    <span>Enlarge Poster</span>
                  </span>
                </button>
              )}

              <div className="flex min-w-0 flex-col justify-between p-7 sm:p-10 lg:col-span-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <Badge variant="copper">28 Oct 2026 • 10:00 AM</Badge>
                    <span className="font-mono text-xs text-[#A7B39A]">
                      {heroEvent.venue}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-3xl font-bold text-[#F3EFE5] sm:text-4xl">
                    {heroEvent.title}
                  </h3>
                  <p className="mt-2.5 text-base text-[#C2BEB3]">
                    {heroEvent.subtitle}
                  </p>
                  {heroEvent.chief_guest && (
                    <p className="mt-4 font-mono text-xs text-[#A7B39A]">
                      Keynote: {heroEvent.chief_guest} —{" "}
                      {heroEvent.chief_guest_title}
                    </p>
                  )}
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[#A7B39A]/15 pt-6">
                  <AnimatedButton
                    href={`/events/${heroEvent.slug}`}
                    variant="copper"
                    size="md"
                  >
                    View Event &amp; Dignitaries
                  </AnimatedButton>
                  <button
                    type="button"
                    onClick={() => handleDownloadIcs(heroEvent)}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#A7B39A]/28 bg-[#171A17] px-4 py-2.5 font-mono text-xs text-[#F3EFE5] transition-colors hover:border-[#C4774A] hover:text-[#C4774A]"
                  >
                    <Download className="h-3.5 w-3.5 text-[#A7B39A]" />
                    <span>.ICS</span>
                  </button>
                </div>
              </div>
            </div>
          </AnimatedCard>
        </div>

        {lightboxEvent?.poster_url && (
          <LightboxModal
            open={Boolean(lightboxEvent)}
            onClose={() => setLightboxEvent(null)}
            imageUrl={lightboxEvent.poster_url}
            title={lightboxEvent.title}
            subtitle={`${lightboxEvent.venue} • ${formatEventDate(lightboxEvent.starts_at)}`}
          />
        )}
      </RevealSection>
    );
  }

  return (
    <RevealSection
      id="events"
      className="border-b border-[#A7B39A]/15 bg-[#171A17] py-18 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-xs tracking-[0.18em] text-[#C4774A] uppercase">
              Exhibition &amp; Calendar
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F3EFE5] sm:text-4xl">
              Events &amp; Technical Colloquiums
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div
              role="tablist"
              aria-label="Filter events by status"
              className="inline-flex flex-wrap gap-1 rounded-full border border-[#A7B39A]/22 bg-[#1D211C] p-1"
            >
              {(
                [
                  { key: "all", label: `All (${counts.all})` },
                  { key: "upcoming", label: `Upcoming (${counts.upcoming})` },
                  { key: "ongoing", label: `Ongoing (${counts.ongoing})` },
                  { key: "completed", label: `Completed (${counts.completed})` },
                ] as const
              ).map((tab) => {
                const active = filter === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(tab.key)}
                    className={cn(
                      "relative cursor-pointer rounded-full px-3.5 py-1.5 font-mono text-[11px] transition-colors",
                      active
                        ? "font-semibold text-[#171A17]"
                        : "text-[#C2BEB3] hover:text-[#F3EFE5]"
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="exhibition-filter-pill"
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

            {showAllLink && (
              <AnimatedButton href="/events" variant="ghost" size="sm">
                Full Archive
              </AnimatedButton>
            )}
          </div>
        </div>

        <AnimatePresence mode="wait">
          {filtered.length === 0 ? (
            <motion.div
              key={`empty-${filter}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
              className="rounded-3xl border border-[#A7B39A]/20 bg-[#1D211C] p-10 text-center"
            >
              <p className="font-display text-xl font-bold text-[#F3EFE5]">
                No {filter} programs scheduled right now
              </p>
              <p className="mx-auto mt-2 max-w-xl text-sm text-[#C2BEB3]">
                New workshops, symposiums, and reading circles will be scheduled
                here following chapter inauguration.
              </p>
              <div className="mt-6">
                <AnimatedButton
                  onClick={() => setFilter("all")}
                  variant="copper"
                  size="sm"
                >
                  View Chapter Inaugural Milestone
                </AnimatedButton>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key={`exhibition-${filter}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
              className="space-y-8"
            >
              {filtered.map((event) => (
                <div
                  key={event.id}
                  className="overflow-hidden rounded-3xl border border-[#A7B39A]/22 bg-[#1D211C]/90"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12">
                    {event.poster_url && (
                      <div className="min-w-0 border-b border-[#A7B39A]/15 bg-[#131613] p-6 lg:col-span-4 lg:border-r lg:border-b-0">
                        <button
                          type="button"
                          onClick={() => setLightboxEvent(event)}
                          className="group relative block w-full cursor-zoom-in overflow-hidden rounded-2xl border border-[#C4774A]/40"
                        >
                          <div className="relative aspect-[4/5] w-full overflow-hidden">
                            <Image
                              src={event.poster_url}
                              alt={`${event.title} Poster`}
                              fill
                              sizes="(max-width: 1024px) 100vw, 32vw"
                              className="object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                          </div>
                          <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full bg-[#171A17]/90 px-3 py-1.5 font-mono text-[10px] text-[#C4774A] backdrop-blur-sm">
                            <Expand className="h-3 w-3" />
                            <span>Inspect Poster</span>
                          </span>
                        </button>
                      </div>
                    )}

                    <div
                      className={cn(
                        "flex min-w-0 flex-col justify-between p-6 sm:p-8 lg:p-10",
                        event.poster_url ? "lg:col-span-8" : "lg:col-span-12"
                      )}
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-3">
                          <Badge
                            variant={
                              event.computedStatus === "upcoming"
                                ? "copper"
                                : "sage"
                            }
                          >
                            {event.computedStatus === "completed"
                              ? "Official Chapter Milestone"
                              : event.computedStatus}
                          </Badge>
                          <span className="font-mono text-xs text-[#A7B39A]">
                            {event.department}
                          </span>
                        </div>

                        <h3 className="mt-4 font-display text-3xl font-bold text-[#F3EFE5] sm:text-4xl">
                          {event.title}
                        </h3>
                        <p className="mt-1 font-display text-lg font-medium text-[#C4774A]">
                          {event.subtitle}
                        </p>
                        <p className="mt-4 text-sm leading-relaxed text-[#C2BEB3] sm:text-base">
                          {event.description}
                        </p>

                        <div className="mt-6 grid grid-cols-1 gap-4 border-y border-[#A7B39A]/15 py-5 sm:grid-cols-3">
                          <div>
                            <p className="flex items-center gap-1.5 font-mono text-[10px] text-[#C4774A] uppercase">
                              <Calendar className="h-3.5 w-3.5" />
                              <span>Date &amp; Time</span>
                            </p>
                            <p className="mt-1 text-sm font-semibold text-[#F3EFE5]">
                              {formatEventDate(event.starts_at)}
                            </p>
                          </div>
                          <div>
                            <p className="flex items-center gap-1.5 font-mono text-[10px] text-[#C4774A] uppercase">
                              <MapPin className="h-3.5 w-3.5" />
                              <span>Venue</span>
                            </p>
                            <p className="mt-1 text-sm font-semibold text-[#F3EFE5]">
                              {event.venue}
                            </p>
                          </div>
                          <div>
                            <p className="flex items-center gap-1.5 font-mono text-[10px] text-[#A7B39A] uppercase">
                              <UserCheck className="h-3.5 w-3.5" />
                              <span>Chief Guest</span>
                            </p>
                            <p className="mt-1 text-sm font-semibold text-[#F3EFE5]">
                              {event.chief_guest || "IEEE Madras Section"}
                            </p>
                            {event.chief_guest_title && (
                              <p className="text-[11px] text-[#A7B39A]">
                                {event.chief_guest_title}
                              </p>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="mt-6 flex flex-wrap items-center gap-3">
                        <AnimatedButton
                          href={`/events/${event.slug}`}
                          variant="copper"
                          size="md"
                        >
                          {event.registration_open
                            ? "Register / Event Details"
                            : "Open Event Dossier"}
                        </AnimatedButton>

                        <a
                          href={buildGoogleCalendarUrl({
                            title: event.title,
                            startsAt: event.starts_at,
                            endsAt: event.ends_at,
                            venue: event.venue,
                            description: event.description,
                            chiefGuest: event.chief_guest,
                            theme: event.theme,
                          })}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-lg border border-[#A7B39A]/28 bg-[#171A17] px-4 py-2.5 text-xs font-medium text-[#F3EFE5] transition-colors hover:border-[#C4774A] hover:text-[#C4774A]"
                        >
                          <CalendarPlus className="h-4 w-4 text-[#C4774A]" />
                          <span>Google Calendar</span>
                        </a>

                        <button
                          type="button"
                          onClick={() => handleDownloadIcs(event)}
                          className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#A7B39A]/28 bg-[#171A17] px-4 py-2.5 text-xs font-medium text-[#F3EFE5] transition-colors hover:border-[#C4774A] hover:text-[#C4774A]"
                        >
                          <Download className="h-4 w-4 text-[#A7B39A]" />
                          <span>.ICS Export</span>
                        </button>
                      </div>
                    </div>
                  </div>

                  {event.dignitaries && event.dignitaries.length > 0 && (
                    <div className="border-t border-[#A7B39A]/15 bg-[#151815] px-6 py-6 sm:px-8">
                      <p className="mb-4 font-mono text-[10px] tracking-[0.2em] text-[#A7B39A] uppercase">
                        Esteemed University Dignitaries
                      </p>
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        {event.dignitaries.map((dig, idx) => (
                          <div
                            key={idx}
                            className="border-l-2 border-[#C4774A]/65 pl-3.5"
                          >
                            <p className="font-mono text-[10px] text-[#C4774A] uppercase">
                              {dig.roleLabel}
                            </p>
                            <p className="mt-0.5 font-display text-sm font-bold text-[#F3EFE5]">
                              {dig.name}
                            </p>
                            <p className="text-xs text-[#C2BEB3]">
                              {dig.designation}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {lightboxEvent?.poster_url && (
        <LightboxModal
          open={Boolean(lightboxEvent)}
          onClose={() => setLightboxEvent(null)}
          imageUrl={lightboxEvent.poster_url}
          title={lightboxEvent.title}
          subtitle={`${lightboxEvent.venue} • ${formatEventDate(lightboxEvent.starts_at)}`}
        />
      )}
    </RevealSection>
  );
}
