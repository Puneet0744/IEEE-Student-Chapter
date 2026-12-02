"use client";

import { CalendarPlus, Download, Expand } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { LightboxModal } from "@/components/motion/ImageReveal";
import { buildGoogleCalendarUrl, buildIcsContent, formatEventDate } from "@/lib/utils";
import type { ChapterEvent } from "@/types/database";

export function EventDetailClient({ event }: { event: ChapterEvent }) {
  const [posterOpen, setPosterOpen] = useState(false);

  const handleDownloadIcs = () => {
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

  return (
    <div className="space-y-5">
      {event.poster_url && (
        <button
          type="button"
          onClick={() => setPosterOpen(true)}
          className="group relative block w-full cursor-zoom-in overflow-hidden rounded-2xl border border-[#C4774A]/40 bg-[#171A17]"
        >
          <div className="relative aspect-[4/5] w-full">
            <Image
              src={event.poster_url}
              alt={`${event.title} Official Poster`}
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
          <div className="flex items-center justify-center gap-2 border-t border-[#A7B39A]/15 bg-[#121512] py-2.5 font-mono text-xs text-[#C4774A]">
            <Expand className="h-3.5 w-3.5" />
            <span>Enlarge Official Poster</span>
          </div>
        </button>
      )}

      <div className="flex flex-col gap-2.5 sm:flex-row lg:flex-col">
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
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#C4774A]/45 bg-[#C4774A]/15 px-4 py-3 text-xs font-semibold text-[#F3EFE5] transition-colors hover:bg-[#C4774A] hover:text-[#171A17]"
        >
          <CalendarPlus className="h-4 w-4" />
          <span>Add to Google Calendar</span>
        </a>

        <button
          type="button"
          onClick={handleDownloadIcs}
          className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#A7B39A]/30 bg-[#1D211C] px-4 py-3 text-xs font-semibold text-[#F3EFE5] transition-colors hover:border-[#C4774A] hover:text-[#C4774A]"
        >
          <Download className="h-4 w-4 text-[#A7B39A]" />
          <span>Download .ICS Calendar File</span>
        </button>
      </div>

      {event.poster_url && (
        <LightboxModal
          open={posterOpen}
          onClose={() => setPosterOpen(false)}
          imageUrl={event.poster_url}
          title={event.title}
          subtitle={`${event.venue} • ${formatEventDate(event.starts_at)}`}
        />
      )}
    </div>
  );
}
