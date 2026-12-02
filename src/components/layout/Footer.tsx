"use client";

import { ArrowUp, ArrowUpRight, Mail, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { SiteSettings } from "@/types/database";

export function Footer({ settings }: { settings: SiteSettings }) {
  return (
    <footer className="relative z-10 border-t border-[#A7B39A]/15 bg-[#121512]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 border-b border-[#A7B39A]/15 pb-8 lg:flex-row lg:items-center">
          <div className="flex items-center gap-3.5">
            <Image
              src="/assets/srm-logo.jpg"
              alt="SRM IST"
              width={36}
              height={36}
              className="rounded-full border border-[#A7B39A]/40 bg-[#F3EFE5]"
            />
            <Image
              src="/assets/ieee-theory-logo.jpg"
              alt="IEEE Information Theory"
              width={36}
              height={36}
              className="rounded-full border border-[#C4774A]/50 bg-[#F3EFE5]"
            />
            <div>
              <p className="font-display text-lg font-bold text-[#F3EFE5]">
                {settings.chapter_name}
              </p>
              <p className="font-mono text-[11px] text-[#A7B39A]">
                {settings.institution_name} • {settings.ieee_section}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs">
            <a
              href={`mailto:${settings.contact_email}`}
              className="inline-flex items-center gap-2 font-mono text-[#F3EFE5] hover:text-[#C4774A]"
            >
              <Mail className="h-3.5 w-3.5 text-[#C4774A]" />
              <span>{settings.contact_email}</span>
            </a>
            <span className="hidden text-[#A7B39A]/40 sm:inline">|</span>
            <span className="inline-flex items-center gap-1.5 text-[#C2BEB3]">
              <MapPin className="h-3.5 w-3.5 text-[#C4774A]" />
              <span>CTECH, Tech Park, Kattankulathur</span>
            </span>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-6 py-7 md:flex-row md:items-center">
          <nav
            aria-label="Footer Directory"
            className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-[#C2BEB3]"
          >
            {[
              { label: "About", href: "/about" },
              { label: "Activities", href: "/activities" },
              { label: "Events", href: "/events" },
              { label: "Team", href: "/team" },
              { label: "Projects", href: "/projects" },
              { label: "Rankings", href: "/achievements" },
              { label: "Gallery", href: "/gallery" },
              { label: "Contact", href: "/contact" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="transition-colors hover:text-[#C4774A]"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex flex-wrap items-center gap-4 text-xs">
            {[
              { label: "LinkedIn", href: settings.linkedin_url },
              { label: "Instagram", href: settings.instagram_url },
              { label: "IEEE Madras", href: settings.ieee_madras_url },
              { label: "SRM IST", href: settings.srm_url },
            ].map((ext) => (
              <a
                key={ext.label}
                href={ext.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-[11px] text-[#F3EFE5] transition-colors hover:text-[#C4774A]"
              >
                <span>{ext.label}</span>
                <ArrowUpRight className="h-3 w-3 text-[#A7B39A]" />
              </a>
            ))}

            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              aria-label="Scroll to top"
              className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#C4774A]/45 px-3 py-1 font-mono text-[10px] text-[#C4774A] transition-colors hover:bg-[#C4774A] hover:text-[#171A17]"
            >
              <ArrowUp className="h-3 w-3" />
              <span>Top</span>
            </button>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-2 border-t border-[#A7B39A]/12 pt-5 text-[11px] text-[#A7B39A] sm:flex-row sm:items-center">
          <p>
            © 2026 {settings.chapter_name} • {settings.institution_name}.
          </p>
          <span className="font-mono text-[#C4774A]">
            {settings.ieee_section}
          </span>
        </div>
      </div>
    </footer>
  );
}
