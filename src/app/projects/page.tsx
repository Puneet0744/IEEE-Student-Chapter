import type { Metadata } from "next";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { PageBanner } from "@/components/ui/PageBanner";
import { getPublicProjects } from "@/lib/content-service";

export const metadata: Metadata = {
  title: "Projects & Algorithmic Code Labs",
  description:
    "Theory-to-code engineering sprints covering Polar & LDPC channel coding simulations, Python/C++ data compression, and Information Bottleneck studies in ML.",
};

export const revalidate = 60;

export default async function ProjectsPage() {
  const projects = await getPublicProjects();

  return (
    <>
      <PageBanner
        code="PROJECTS // 05"
        eyebrow="Algorithmic Code Sprints"
        title="Software Simulations & Research Implementations"
        description="Pairing Claude Shannon's mathematical foundations with practical C++, Python, and machine learning software experiments built by SRM IST students."
        breadcrumb="Projects"
      />
      <ProjectsSection projects={projects} showExploreLink={false} />
    </>
  );
}
