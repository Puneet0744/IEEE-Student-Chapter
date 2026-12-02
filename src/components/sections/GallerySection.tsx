"use client";

import { Expand } from "lucide-react";
import { useMemo, useState } from "react";
import { AnimatedButton } from "@/components/motion/AnimatedButton";
import { ImageReveal, LightboxModal } from "@/components/motion/ImageReveal";
import { RevealSection } from "@/components/motion/RevealSection";
import { cn } from "@/lib/utils";
import type { GalleryItem } from "@/types/database";

const VISUAL_MOSAIC_FRAMES: GalleryItem[] = [
  {
    id: "mosaic-faculty",
    title: "Dr. Balamurugan G — Faculty Advisor",
    caption: "Associate Professor, Dept. of Computing Technologies (CTECH), SRM IST.",
    category: "team",
    image_url: "/assets/team/balamurugan-g.png",
    event_id: null,
    captured_on: "2026-10-28",
    published: true,
    display_order: 2,
  },
  {
    id: "mosaic-chair",
    title: "Shreyash Mishra — Chapter Chairman",
    caption: "IEEE Information Theory Society — SRM IST Student Branch Chapter.",
    category: "team",
    image_url: "/assets/team/shreyash-mishra.jpg",
    event_id: null,
    captured_on: "2026-10-28",
    published: true,
    display_order: 3,
  },
  {
    id: "mosaic-vicechair",
    title: "Abhimanyu Guleria — Vice Chairman",
    caption: "Student Executive Board — IEEE Information Theory Society SRM IST.",
    category: "team",
    image_url: "/assets/team/abhimanyu-guleria.jpg",
    event_id: null,
    captured_on: "2026-10-28",
    published: true,
    display_order: 4,
  },
  {
    id: "mosaic-secretary",
    title: "Vaibhavi Sharma B — Chapter Secretary",
    caption: "Student Executive Board — IEEE Information Theory Society SRM IST.",
    category: "team",
    image_url: "/assets/team/vaibhavi-sharma.jpg",
    event_id: null,
    captured_on: "2026-10-28",
    published: true,
    display_order: 5,
  },
];

export function GallerySection({
  items,
  placeholderNote,
  showExploreLink = true,
}: {
  items: GalleryItem[];
  placeholderNote: string;
  showExploreLink?: boolean;
}) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);

  const combinedItems = useMemo(() => {
    const existingUrls = new Set(items.map((i) => i.image_url));
    const additions = VISUAL_MOSAIC_FRAMES.filter(
      (f) => !existingUrls.has(f.image_url)
    );
    return [...items, ...additions];
  }, [items]);

  const categories = useMemo(
    () => ["all", ...Array.from(new Set(combinedItems.map((i) => i.category)))],
    [combinedItems]
  );

  const filtered = useMemo(
    () =>
      selectedCategory === "all"
        ? combinedItems
        : combinedItems.filter((item) => item.category === selectedCategory),
    [combinedItems, selectedCategory]
  );

  const leadItem = filtered[0];
  const gridItems = filtered.slice(1, 5);

  return (
    <RevealSection
      id="gallery"
      className="border-b border-[#A7B39A]/15 bg-[#121512] py-18 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs tracking-[0.18em] text-[#C4774A] uppercase">
              Visual Archive
            </p>
            <h2 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-[#F3EFE5] sm:text-4xl">
              Gallery
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {!showExploreLink && categories.length > 2 && (
              <div className="flex flex-wrap gap-1.5">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={cn(
                      "cursor-pointer rounded-full border px-3 py-1 font-mono text-[11px] capitalize transition-colors",
                      selectedCategory === cat
                        ? "border-[#C4774A] bg-[#C4774A] text-[#171A17]"
                        : "border-[#A7B39A]/25 bg-[#171A17] text-[#C2BEB3] hover:text-[#F3EFE5]"
                    )}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            )}
            {showExploreLink && (
              <AnimatedButton href="/gallery" variant="ghost" size="sm">
                Full Gallery
              </AnimatedButton>
            )}
          </div>
        </div>

        {/* Immersive Asymmetric Mosaic */}
        {leadItem && (
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            {/* Tall Exhibition Feature */}
            <div className="group relative min-w-0 lg:col-span-5">
              <ImageReveal
                src={leadItem.image_url}
                alt={leadItem.title}
                width={800}
                height={1000}
                showExpandHint
                onOpenLightbox={() => setActiveItem(leadItem)}
                className="h-full min-h-[380px]"
                imgClassName="h-full w-full object-cover object-top"
              />
              <div className="pointer-events-none absolute inset-x-4 bottom-4 rounded-xl bg-[#171A17]/88 px-4 py-3 backdrop-blur-md">
                <p className="font-mono text-[10px] tracking-widest text-[#C4774A] uppercase">
                  {leadItem.category}
                </p>
                <p className="font-display text-sm font-bold text-[#F3EFE5]">
                  {leadItem.title}
                </p>
              </div>
            </div>

            {/* Right 2x2 Visual Exhibition Grid */}
            <div className="grid min-w-0 grid-cols-2 gap-4 lg:col-span-7">
              {gridItems.map((item) => (
                <div
                  key={item.id}
                  onClick={() => setActiveItem(item)}
                  className="group relative aspect-[4/4.2] cursor-zoom-in overflow-hidden rounded-2xl border border-[#A7B39A]/20 bg-[#1D211C]"
                >
                  <ImageReveal
                    src={item.image_url}
                    alt={item.title}
                    fill
                    className="h-full w-full rounded-none border-0"
                    imgClassName="object-cover object-top"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#171A17]/90 via-transparent to-transparent" />
                  <div className="pointer-events-none absolute right-3 bottom-3 left-3 flex items-end justify-between gap-2">
                    <p className="truncate font-display text-xs font-semibold text-[#F3EFE5] sm:text-sm">
                      {item.title}
                    </p>
                    <Expand className="h-3.5 w-3.5 shrink-0 text-[#C4774A] opacity-0 transition-opacity group-hover:opacity-100" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <p className="mt-5 font-mono text-[11px] text-[#A7B39A]">
          {placeholderNote}
        </p>
      </div>

      {activeItem && (
        <LightboxModal
          open={Boolean(activeItem)}
          onClose={() => setActiveItem(null)}
          imageUrl={activeItem.image_url}
          title={activeItem.title}
          subtitle={activeItem.caption}
        />
      )}
    </RevealSection>
  );
}
