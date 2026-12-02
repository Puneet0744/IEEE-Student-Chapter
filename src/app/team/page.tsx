import type { Metadata } from "next";
import { TeamShowcaseSection } from "@/components/sections/TeamShowcaseSection";
import { PageBanner } from "@/components/ui/PageBanner";
import { getPublicTeamMembers } from "@/lib/content-service";

export const metadata: Metadata = {
  title: "Faculty Mentors & Leadership Team",
  description:
    "Meet the CTECH faculty advisor, convenors, and the 19-member student executive & domain leadership team of IEEE Information Theory Society at SRM IST.",
};

export const revalidate = 60;

export default async function TeamPage() {
  const members = await getPublicTeamMembers();

  return (
    <>
      <PageBanner
        code="ROSTER // 04"
        eyebrow="Department Convenors & Student Executive Board"
        title="Chapter Mentorship & Student Leadership"
        description="Guided by Department of Computing Technologies (CTECH) faculty mentors and driven by dedicated student domain heads and associates."
        breadcrumb="Team"
      />
      <TeamShowcaseSection members={members} previewMode={false} />
    </>
  );
}
