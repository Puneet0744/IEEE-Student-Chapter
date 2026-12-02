import type { Metadata } from "next";
import { ActivitiesSection } from "@/components/sections/ActivitiesSection";
import { MissionAndScopeSection } from "@/components/sections/MissionAndScopeSection";
import { PageBanner } from "@/components/ui/PageBanner";
import { getPublicActivities } from "@/lib/content-service";

export const metadata: Metadata = {
  title: "Activities & Chapter Pillars",
  description:
    "Four core student initiatives: Research Paper Mentorship, Peer Reading Circles, IEEE Madras Section Network, and Algorithmic Code Sprints.",
};

export const revalidate = 60;

export default async function ActivitiesPage() {
  const activities = await getPublicActivities();

  return (
    <>
      <PageBanner
        code="PILLARS // 02"
        eyebrow="Student Tracks & Technical Programs"
        title="Activities, Research Circles & Engineering Sprints"
        description="Bridging theoretical computer science and Claude Shannon's foundational proofs with practical C++/Python simulations and IEEE publication pathways."
        breadcrumb="Activities"
      />
      <ActivitiesSection activities={activities} showExploreLink={false} />
      <MissionAndScopeSection />
    </>
  );
}
