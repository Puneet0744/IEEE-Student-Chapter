"use client";

import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { ContactInquiryForm } from "@/components/forms/ContactInquiryForm";
import { RevealSection } from "@/components/motion/RevealSection";
import { SectionHeader } from "@/components/ui/SectionHeader";
import type { SiteSettings } from "@/types/database";

export function ContactSection({ settings }: { settings: SiteSettings }) {
  return (
    <RevealSection id="contact" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          code="CONTACT"
          eyebrow="Chapter Desk"
          title="Connect With CTECH Chapter Leadership"
          subtitle="A student-led academic society exploring information theory, signal processing, data compression, cryptography, and computing technologies."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          <div className="min-w-0 space-y-4 lg:col-span-5">
            <div className="rounded-2xl border border-[#A7B39A]/20 bg-[#1D211C]/90 p-6">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#C4774A]" />
                <div>
                  <p className="font-mono text-xs tracking-wider text-[#A7B39A] uppercase">
                    Campus Address
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-[#F3EFE5]">
                    {settings.contact_address}
                  </p>
                  <p className="mt-2 font-mono text-xs text-[#C4774A]">
                    {settings.office_location}
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-[#A7B39A]/20 bg-[#1D211C]/90 p-6">
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#C4774A]" />
                <div>
                  <p className="font-mono text-xs tracking-wider text-[#A7B39A] uppercase">
                    Official Chapter Email
                  </p>
                  <a
                    href={`mailto:${settings.contact_email}`}
                    className="mt-1 block font-display text-lg font-bold text-[#F3EFE5] transition-colors hover:text-[#C4774A]"
                  >
                    {settings.contact_email}
                  </a>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {[
                { label: "LinkedIn", href: settings.linkedin_url },
                { label: "Instagram", href: settings.instagram_url },
                { label: "IEEE Madras", href: settings.ieee_madras_url },
                { label: "SRM IST", href: settings.srm_url },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-xl border border-[#A7B39A]/20 bg-[#1D211C]/90 px-4 py-3 text-xs font-medium text-[#F3EFE5] transition-colors hover:border-[#C4774A] hover:text-[#C4774A]"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#A7B39A] group-hover:text-[#C4774A]" />
                </a>
              ))}
            </div>
          </div>

          <div className="min-w-0 lg:col-span-7">
            <ContactInquiryForm />
          </div>
        </div>
      </div>
    </RevealSection>
  );
}
