import type { Metadata } from "next";
import { ContactSection } from "@/components/sections/ContactSection";
import { PageBanner } from "@/components/ui/PageBanner";
import { getPublicSiteSettings } from "@/lib/content-service";

export const metadata: Metadata = {
  title: "Contact & Chapter Inquiries",
  description:
    "Reach the IEEE Information Theory Society Student Branch Chapter at Tech Park, Department of Computing Technologies (CTECH), SRM IST Kattankulathur.",
};

export const revalidate = 60;

export default async function ContactPage() {
  const settings = await getPublicSiteSettings();

  return (
    <>
      <PageBanner
        code="CONTACT // 09"
        eyebrow="Department of Computing Technologies (CTECH)"
        title="Contact & Chapter Inquiries"
        description="Connect with our student leadership and faculty convenors for event partnerships, reading circles, or chapter membership queries."
        breadcrumb="Contact"
      />
      <ContactSection settings={settings} />
    </>
  );
}
