import { ArrowLeft, Calendar, MapPin, UserCheck, Users } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EventRegistrationForm } from "@/components/forms/EventRegistrationForm";
import { EventDetailClient } from "@/components/sections/EventDetailClient";
import { Badge } from "@/components/ui/Badge";
import { getPublicEventBySlug } from "@/lib/content-service";
import { formatEventDate, getEventDisplayStatus } from "@/lib/utils";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const event = await getPublicEventBySlug(slug);
  if (!event) {
    return { title: "Event Not Found" };
  }
  return {
    title: event.title,
    description: event.subtitle || event.description,
    openGraph: event.poster_url
      ? { images: [event.poster_url] }
      : undefined,
  };
}

export default async function EventDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const event = await getPublicEventBySlug(slug);
  if (!event) {
    notFound();
  }

  const status = getEventDisplayStatus(event);
  const registeredCount = event.registered_count ?? 0;
  const seatsRemaining = Math.max(0, event.capacity - registeredCount);

  return (
    <div className="py-10 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/events"
            className="inline-flex items-center gap-2 font-mono text-xs text-[#A7B39A] transition-colors hover:text-[#C4774A]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to All Events</span>
          </Link>

          <Badge variant={status === "upcoming" ? "copper" : "sage"}>
            {status === "completed"
              ? "Completed Ceremony / Archive"
              : status === "ongoing"
              ? "Live Now"
              : "Upcoming Event"}
          </Badge>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left: Official Poster & Calendar Actions */}
          <div className="min-w-0 lg:col-span-4">
            <EventDetailClient event={event} />
          </div>

          {/* Right: Event Monograph, Dignitaries & Atomic Student Registration */}
          <div className="min-w-0 space-y-8 lg:col-span-8">
            <div className="rounded-2xl border border-[#A7B39A]/20 bg-[#1D211C]/90 p-6 sm:p-8">
              <p className="font-mono text-xs text-[#C4774A] uppercase">
                {event.department}
              </p>
              {event.theme && (
                <p className="mt-2 font-mono text-xs tracking-wider text-[#A7B39A]">
                  Theme: &ldquo;{event.theme}&rdquo;
                </p>
              )}
              <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F3EFE5] sm:text-4xl">
                {event.title}
              </h1>
              <p className="mt-1.5 text-lg font-medium text-[#C4774A]">
                {event.subtitle}
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#C2BEB3]">
                {event.description}
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-[#A7B39A]/18 bg-[#171A17] p-4">
                  <div className="flex items-center gap-1.5 font-mono text-[10px] text-[#C4774A] uppercase">
                    <Calendar className="h-3.5 w-3.5" />
                    <span>Schedule</span>
                  </div>
                  <p className="mt-1.5 text-sm font-semibold text-[#F3EFE5]">
                    {formatEventDate(event.starts_at)}
                  </p>
                </div>

                <div className="rounded-xl border border-[#A7B39A]/18 bg-[#171A17] p-4">
                  <div className="flex items-center gap-1.5 font-mono text-[10px] text-[#C4774A] uppercase">
                    <MapPin className="h-3.5 w-3.5" />
                    <span>Venue</span>
                  </div>
                  <p className="mt-1.5 text-sm font-semibold text-[#F3EFE5]">
                    {event.venue}
                  </p>
                </div>

                <div className="rounded-xl border border-[#A7B39A]/18 bg-[#171A17] p-4">
                  <div className="flex items-center gap-1.5 font-mono text-[10px] text-[#A7B39A] uppercase">
                    <UserCheck className="h-3.5 w-3.5" />
                    <span>Chief Guest</span>
                  </div>
                  <p className="mt-1.5 text-sm font-semibold text-[#F3EFE5]">
                    {event.chief_guest || "IEEE Madras Section"}
                  </p>
                  {event.chief_guest_title && (
                    <p className="mt-0.5 text-[11px] text-[#A7B39A]">
                      {event.chief_guest_title}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {event.dignitaries && event.dignitaries.length > 0 && (
              <div className="rounded-2xl border border-[#A7B39A]/20 bg-[#1D211C]/90 p-6 sm:p-8">
                <div className="mb-4 flex items-center gap-2">
                  <Users className="h-4 w-4 text-[#C4774A]" />
                  <h2 className="font-display text-xl font-bold text-[#F3EFE5]">
                    Esteemed University Dignitaries ({event.dignitaries.length})
                  </h2>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  {event.dignitaries.map((dig, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-[#A7B39A]/18 bg-[#171A17] p-4"
                    >
                      <p className="font-mono text-[10px] tracking-widest text-[#C4774A] uppercase">
                        {dig.roleLabel}
                      </p>
                      <p className="mt-1 font-display text-base font-bold text-[#F3EFE5]">
                        {dig.name}
                      </p>
                      <p className="mt-0.5 text-xs text-[#C2BEB3]">
                        {dig.designation}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <EventRegistrationForm
              eventId={event.id}
              eventTitle={event.title}
              registrationOpen={event.registration_open}
              seatsRemaining={seatsRemaining}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
