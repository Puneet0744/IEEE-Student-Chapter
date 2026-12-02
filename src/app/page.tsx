import { AboutVisualSection } from "@/components/sections/AboutVisualSection";
import { EventsShowcaseSection } from "@/components/sections/EventsShowcaseSection";
import { GallerySection } from "@/components/sections/GallerySection";
import { HeroSection } from "@/components/sections/HeroSection";
import { HighlightsSection } from "@/components/sections/HighlightsSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { TeamShowcaseSection } from "@/components/sections/TeamShowcaseSection";
import {
  getPublicEvents,
  getPublicGallery,
  getPublicProjects,
  getPublicSiteSettings,
  getPublicTeamMembers,
} from "@/lib/content-service";

export const revalidate = 60;

export default async function HomePage() {
  const [settings, events, team, projects, gallery] = await Promise.all([
    getPublicSiteSettings(),
    getPublicEvents(),
    getPublicTeamMembers(),
    getPublicProjects(),
    getPublicGallery(),
  ]);

  return (
    <>
      <HeroSection settings={settings} />
      <AboutVisualSection />
      <HighlightsSection />
      <EventsShowcaseSection events={events} compactVisual />
      <ProjectsSection projects={projects} compactVisual />
      <TeamShowcaseSection members={team} previewMode />
      <GallerySection
        items={gallery}
        placeholderNote={settings.gallery_placeholder_note}
      />
    </>
  );
}
