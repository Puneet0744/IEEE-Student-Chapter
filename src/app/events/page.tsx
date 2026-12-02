import type { Metadata } from "next";
import { EventsShowcaseSection } from "@/components/sections/EventsShowcaseSection";
import { PageBanner } from "@/components/ui/PageBanner";
import { getPublicEvents } from "@/lib/content-service";

export const metadata: Metadata = {
  title: "Events & Technical Programs",
  description:
    "Official chapter inauguration, distinguished guest keynotes, workshops, and academic colloquiums at SRM IST.",
};

export const revalidate = 60;

export default async function EventsPage() {
  const events = await getPublicEvents();

  return (
    <>
      <PageBanner
        code="EVENTS // 03"
        eyebrow="Chapter Calendar"
        title="Events, Ceremonies & Technical Colloquiums"
        description="Explore official chapter inaugurations, IEEE Madras Section guest lectures, reading circles, and interactive technical workshops."
        breadcrumb="Events"
      />
      <EventsShowcaseSection events={events} showAllLink={false} />
    </>
  );
}
