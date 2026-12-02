import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { ChapterEvent, EventDisplayStatus } from "@/types/database";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getEventDisplayStatus(
  event: Pick<ChapterEvent, "starts_at" | "ends_at">,
  referenceDate = new Date()
): EventDisplayStatus {
  const start = new Date(event.starts_at).getTime();
  const end = event.ends_at
    ? new Date(event.ends_at).getTime()
    : start + 3 * 60 * 60 * 1000;
  const now = referenceDate.getTime();

  if (Number.isNaN(start)) return "upcoming";
  if (now < start) return "upcoming";
  if (now >= start && now <= end) return "ongoing";
  return "completed";
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export function formatEventDate(isoString: string): string {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return isoString;
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
    timeZone: "Asia/Kolkata",
  }).format(date);
}

export function buildGoogleCalendarUrl(event: {
  title: string;
  startsAt: string;
  endsAt?: string | null;
  venue: string;
  description: string;
  chiefGuest?: string | null;
  theme?: string | null;
}): string {
  const toUtcStamp = (iso: string) =>
    new Date(iso).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");

  const start = toUtcStamp(event.startsAt);
  const end = event.endsAt
    ? toUtcStamp(event.endsAt)
    : toUtcStamp(new Date(new Date(event.startsAt).getTime() + 3 * 60 * 60 * 1000).toISOString());

  const detailsLines = [
    event.description,
    event.chiefGuest ? `Chief Guest: ${event.chiefGuest}` : null,
    `Venue: ${event.venue}`,
    event.theme ? `Theme: ${event.theme}` : null,
  ].filter(Boolean);

  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: event.title,
    dates: `${start}/${end}`,
    details: detailsLines.join("\n"),
    location: `${event.venue}, SRM Institute of Science and Technology, Kattankulathur, Chengalpattu, Tamil Nadu - 603203`,
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function buildIcsContent(event: {
  slug: string;
  title: string;
  startsAt: string;
  endsAt?: string | null;
  venue: string;
  description: string;
  chiefGuest?: string | null;
  theme?: string | null;
}): string {
  const toUtcStamp = (iso: string) =>
    new Date(iso).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");

  const start = toUtcStamp(event.startsAt);
  const end = event.endsAt
    ? toUtcStamp(event.endsAt)
    : toUtcStamp(new Date(new Date(event.startsAt).getTime() + 3 * 60 * 60 * 1000).toISOString());

  const descParts = [
    event.description,
    event.chiefGuest ? `Chief Guest: ${event.chiefGuest}` : null,
    `Venue: ${event.venue}`,
    event.theme ? `Theme: ${event.theme}` : null,
  ]
    .filter(Boolean)
    .join("\\n");

  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//IEEE Information Theory Society SRM IST//Chapter Calendar//EN",
    "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT",
    `UID:${event.slug}@srmist.edu.in`,
    `DTSTAMP:${toUtcStamp(new Date().toISOString())}`,
    `DTSTART:${start}`,
    `DTEND:${end}`,
    `SUMMARY:${event.title}`,
    `DESCRIPTION:${descParts}`,
    `LOCATION:${event.venue}, SRM Institute of Science and Technology, Kattankulathur, Tamil Nadu - 603203`,
    "STATUS:CONFIRMED",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}
