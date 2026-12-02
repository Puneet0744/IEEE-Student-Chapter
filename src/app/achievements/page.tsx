import type { Metadata } from "next";
import { RankingsSection } from "@/components/sections/RankingsSection";
import { PageBanner } from "@/components/ui/PageBanner";
import { getPublicAchievements } from "@/lib/content-service";

export const metadata: Metadata = {
  title: "Achievements & Institutional Pedigree",
  description:
    "Official national rankings and accreditations of SRM Institute of Science and Technology: NIRF 2025, IIRF 2026, The Week 2026, Times Survey 2025, NAAC A++ & UGC Category 1.",
};

export const revalidate = 60;

export default async function AchievementsPage() {
  const achievements = await getPublicAchievements();

  return (
    <>
      <PageBanner
        code="PEDIGREE // 06"
        eyebrow="Institutional Recognition & Chapter Milestones"
        title="SRM IST Official National Rankings & Accreditations"
        description="Verified national ranking metrics across NIRF 2025, IIRF 2026, The Week 2026, Times Engineering Survey 2025, NAAC A++, and UGC Category 1."
        breadcrumb="Achievements"
      />
      <RankingsSection achievements={achievements} defaultExpanded />
    </>
  );
}
