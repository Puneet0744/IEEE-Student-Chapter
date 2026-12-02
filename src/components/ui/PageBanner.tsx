"use client";

import Link from "next/link";
import { AnimationWrapper } from "@/components/motion/AnimationWrapper";
import { Badge } from "@/components/ui/Badge";

interface PageBannerProps {
  code: string;
  eyebrow: string;
  title: string;
  description: string;
  breadcrumb: string;
}

export function PageBanner({
  code,
  eyebrow,
  title,
  description,
  breadcrumb,
}: PageBannerProps) {
  return (
    <section className="border-b border-[#A7B39A]/15 bg-[#121512]/80 pt-10 pb-12 sm:pt-14 sm:pb-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimationWrapper trigger="mount" variant="fadeUp">
          <div className="mb-5 flex flex-wrap items-center gap-2 font-mono text-xs text-[#A7B39A]">
            <Link href="/" className="transition-colors hover:text-[#C4774A]">
              Home
            </Link>
            <span className="text-[#C4774A]">/</span>
            <span className="text-[#F3EFE5]">{breadcrumb}</span>
          </div>

          <div className="mb-4 flex flex-wrap items-center gap-2.5">
            <Badge variant="copper">{code}</Badge>
            <span className="font-mono text-xs tracking-[0.18em] text-[#A7B39A] uppercase">
              {eyebrow}
            </span>
          </div>

          <h1 className="max-w-4xl font-display text-3xl font-bold tracking-tight text-[#F3EFE5] sm:text-5xl">
            {title}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#C2BEB3] sm:text-lg">
            {description}
          </p>
        </AnimationWrapper>
      </div>
    </section>
  );
}
