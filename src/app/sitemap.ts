import type { MetadataRoute } from "next";
import { getPublicEvents } from "@/lib/content-service";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://ieee-its-srmist.vercel.app";

  const staticRoutes = [
    "",
    "/about",
    "/activities",
    "/events",
    "/team",
    "/projects",
    "/achievements",
    "/gallery",
    "/contact",
  ];

  const events = await getPublicEvents();

  return [
    ...staticRoutes.map((route) => ({
      url: `${baseUrl}${route}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: route === "" ? 1.0 : 0.8,
    })),
    ...events.map((event) => ({
      url: `${baseUrl}/events/${event.slug}`,
      lastModified: new Date(event.updated_at || event.starts_at),
      changeFrequency: "weekly" as const,
      priority: 0.75,
    })),
  ];
}
