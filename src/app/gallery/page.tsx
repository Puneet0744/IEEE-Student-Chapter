import type { Metadata } from "next";
import { GallerySection } from "@/components/sections/GallerySection";
import { PageBanner } from "@/components/ui/PageBanner";
import { getPublicGallery, getPublicSiteSettings } from "@/lib/content-service";

export const metadata: Metadata = {
  title: "Club Gallery & Ceremony Archive",
  description:
    "Official posters, event photography, and domain proceedings from the IEEE Information Theory Society Student Branch Chapter at SRM IST.",
};

export const revalidate = 60;

export default async function GalleryPage() {
  const [items, settings] = await Promise.all([
    getPublicGallery(),
    getPublicSiteSettings(),
  ]);

  return (
    <>
      <PageBanner
        code="GALLERY // 07"
        eyebrow="Visual Archive"
        title="Club Gallery & Official Media"
        description={settings.gallery_placeholder_note}
        breadcrumb="Gallery"
      />
      <GallerySection
        items={items}
        placeholderNote={settings.gallery_placeholder_note}
        showExploreLink={false}
      />
    </>
  );
}
