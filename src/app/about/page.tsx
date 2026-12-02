import type { Metadata } from "next";
import { MissionAndScopeSection } from "@/components/sections/MissionAndScopeSection";
import { RankingsSection } from "@/components/sections/RankingsSection";
import { PageBanner } from "@/components/ui/PageBanner";
import {
  getPublicAchievements,
  getPublicSiteSettings,
} from "@/lib/content-service";

export const metadata: Metadata = {
  title: "About & Academic Mission",
  description:
    "Chartered under the Department of Computing Technologies (CTECH), School of Computing at SRM IST under the IEEE Madras Section.",
};

export const revalidate = 60;

export default async function AboutPage() {
  const [settings, achievements] = await Promise.all([
    getPublicSiteSettings(),
    getPublicAchievements(),
  ]);

  return (
    <>
      <PageBanner
        code="CHARTER // 01"
        eyebrow="Organization Identity & Heritage"
        title="IEEE Information Theory Society — SRM IST Student Branch Chapter"
        description={`Chartered under the ${settings.department_name}, ${settings.school_name}, at ${settings.institution_name} within the ${settings.ieee_section}.`}
        breadcrumb="About"
      />

      <section className="border-b border-[#A7B39A]/15 py-12">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 md:grid-cols-3 lg:px-8">
          <div className="rounded-2xl border border-[#A7B39A]/20 bg-[#1D211C] p-6">
            <p className="font-mono text-xs text-[#C4774A] uppercase">
              Academic Host
            </p>
            <h2 className="mt-2 font-display text-lg font-bold text-[#F3EFE5]">
              {settings.department_name}
            </h2>
            <p className="mt-1 text-sm text-[#C2BEB3]">{settings.school_name}</p>
          </div>
          <div className="rounded-2xl border border-[#A7B39A]/20 bg-[#1D211C] p-6">
            <p className="font-mono text-xs text-[#C4774A] uppercase">
              IEEE Section
            </p>
            <h2 className="mt-2 font-display text-lg font-bold text-[#F3EFE5]">
              {settings.ieee_section}
            </h2>
            <p className="mt-1 text-sm text-[#C2BEB3]">
              Official Student Branch Chapter Network
            </p>
          </div>
          <div className="rounded-2xl border border-[#A7B39A]/20 bg-[#1D211C] p-6">
            <p className="font-mono text-xs text-[#C4774A] uppercase">
              Chapter Theme
            </p>
            <h2 className="mt-2 font-display text-lg font-bold text-[#F3EFE5]">
              &ldquo;{settings.theme_motto}&rdquo;
            </h2>
            <p className="mt-1 text-sm text-[#C2BEB3]">
              Official Chapter Guiding Motto
            </p>
          </div>
        </div>
      </section>

      <MissionAndScopeSection />
      <RankingsSection achievements={achievements} />
    </>
  );
}
