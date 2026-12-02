"use client";

import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "framer-motion";
import { ArrowUpRight, Compass, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { EASE_EDITORIAL } from "@/lib/motion/variants";
import { cn } from "@/lib/utils";
import type { SiteSettings } from "@/types/database";

const PRIMARY_RAIL = [
  { label: "Home", href: "/" },
  { label: "Chapter", href: "/about" },
  { label: "Labs", href: "/activities" },
  { label: "Programs", href: "/events" },
  { label: "People", href: "/team" },
  { label: "Archive", href: "/gallery" },
  { label: "Connect", href: "/contact" },
] as const;

const FULL_DIRECTORY = [
  { code: "01", label: "Home Monograph", href: "/", note: "Overview & 3D Lattice" },
  { code: "02", label: "Chapter Charter & 1948", href: "/about", note: "CTECH & Shannon Legacy" },
  { code: "03", label: "Student Initiatives", href: "/activities", note: "Mentorship & Code Sprints" },
  { code: "04", label: "Events & Ceremonies", href: "/events", note: "Inaugural & Colloquiums" },
  { code: "05", label: "Faculty & Student Board", href: "/team", note: "23 Mentors & Leads" },
  { code: "06", label: "Algorithmic Labs", href: "/projects", note: "Polar, LDPC & ML Tracks" },
  { code: "07", label: "SRM IST Pedigree", href: "/achievements", note: "NIRF, IIRF & Accreditations" },
  { code: "08", label: "Media Archive", href: "/gallery", note: "Official Posters & Photos" },
  { code: "09", label: "Contact Desk", href: "/contact", note: "Tech Park, SRM IST" },
] as const;

export function Navbar({ settings }: { settings: SiteSettings }) {
  const pathname = usePathname();
  const shouldReduce = useReducedMotion();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [indexOpen, setIndexOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 32);
  });

  useEffect(() => {
    if (!indexOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIndexOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [indexOpen]);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 border-b backdrop-blur-xl transition-all duration-300",
          scrolled
            ? "border-[#C4774A]/25 bg-[#171A17]/88 py-2.5 shadow-[0_12px_32px_-16px_rgba(0,0,0,0.85)]"
            : "border-[#A7B39A]/12 bg-[#171A17]/70 py-3.5"
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          {/* Left: Minimal Laboratory Monogram */}
          <Link
            href="/"
            className={cn(
              "group flex min-w-0 items-center gap-3 rounded-full border px-3 py-1.5 transition-all duration-300",
              scrolled
                ? "border-[#A7B39A]/22 bg-[#171A17]/90 shadow-lg backdrop-blur-xl"
                : "border-transparent bg-transparent px-0"
            )}
          >
            <div className="flex shrink-0 items-center -space-x-2">
              <div className="relative h-8 w-8 overflow-hidden rounded-full border border-[#A7B39A]/40 bg-[#F3EFE5]">
                <Image
                  src="/assets/srm-logo.jpg"
                  alt="SRM IST Seal"
                  width={32}
                  height={32}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="relative h-8 w-8 overflow-hidden rounded-full border border-[#C4774A] bg-[#F3EFE5]">
                <Image
                  src="/assets/ieee-theory-logo.jpg"
                  alt="IEEE Information Theory Society"
                  width={32}
                  height={32}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
            <div className="min-w-0">
              <span className="block truncate font-mono text-[11px] font-semibold tracking-[0.14em] text-[#F3EFE5] uppercase transition-colors group-hover:text-[#C4774A]">
                IEEE ITS // SRM IST
              </span>
              <span className="hidden truncate font-mono text-[9px] tracking-wider text-[#A7B39A] uppercase sm:block">
                {settings.ieee_section} • CTECH
              </span>
            </div>
          </Link>

          {/* Center: Floating Command Pill Rail */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-1 rounded-full border border-[#A7B39A]/22 bg-[#1B1F1A]/90 p-1.5 shadow-[0_12px_32px_-16px_rgba(0,0,0,0.8)] backdrop-blur-xl lg:flex"
          >
            {PRIMARY_RAIL.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname?.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative rounded-full px-3.5 py-1.5 font-mono text-[11px] tracking-wider uppercase transition-colors",
                    isActive
                      ? "font-semibold text-[#171A17]"
                      : "text-[#C2BEB3] hover:text-[#F3EFE5]"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId={shouldReduce ? undefined : "command-pill-active"}
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-full bg-[#C4774A]"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right: Index Drawer Trigger */}
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setIndexOpen(true)}
              aria-expanded={indexOpen}
              aria-label="Open full chapter index"
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#A7B39A]/28 bg-[#1B1F1A]/90 px-3.5 py-2 font-mono text-[11px] tracking-wider text-[#F3EFE5] uppercase backdrop-blur-xl transition-colors hover:border-[#C4774A] hover:text-[#C4774A]"
            >
              <Compass className="h-3.5 w-3.5 text-[#C4774A]" />
              <span>Directory</span>
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Architectural Index Overlay */}
      <AnimatePresence>
        {indexOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
            className="fixed inset-0 z-50 overflow-y-auto bg-[#171A17]/96 backdrop-blur-xl"
            role="dialog"
            aria-modal="true"
            aria-label="Chapter Index Directory"
          >
            <div className="mx-auto flex min-h-full max-w-6xl flex-col justify-between px-4 py-8 sm:px-6 lg:px-8">
              <div>
                <div className="flex items-center justify-between border-b border-[#A7B39A]/18 pb-5">
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.22em] text-[#C4774A] uppercase">
                      {settings.institution_name} • {settings.school_name}
                    </p>
                    <h2 className="mt-1 font-display text-2xl font-bold text-[#F3EFE5]">
                      {settings.chapter_name} — Index
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIndexOpen(false)}
                    aria-label="Close directory overlay"
                    className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#C4774A]/45 bg-[#1D211C] text-[#F3EFE5] transition-colors hover:bg-[#C4774A] hover:text-[#171A17]"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <nav className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-2">
                  {FULL_DIRECTORY.map((item, idx) => {
                    const active =
                      item.href === "/"
                        ? pathname === "/"
                        : pathname?.startsWith(item.href);

                    return (
                      <motion.div
                        key={item.href}
                        initial={shouldReduce ? undefined : { opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.3,
                          delay: shouldReduce ? 0 : idx * 0.025,
                          ease: EASE_EDITORIAL,
                        }}
                        className={
                          idx === FULL_DIRECTORY.length - 1 ? "sm:col-span-2" : ""
                        }
                      >
                        <Link
                          href={item.href}
                          onClick={() => setIndexOpen(false)}
                          className={cn(
                            "group flex items-center justify-between rounded-2xl border px-5 py-4 transition-all duration-200",
                            active
                              ? "border-[#C4774A] bg-[#343B32]/85"
                              : "border-[#A7B39A]/18 bg-[#1D211C]/75 hover:border-[#C4774A]/60 hover:bg-[#232822]"
                          )}
                        >
                          <div className="flex items-center gap-4">
                            <span className="font-mono text-sm font-bold text-[#C4774A]">
                              {item.code}
                            </span>
                            <div>
                              <p className="font-display text-lg font-semibold text-[#F3EFE5] group-hover:text-[#C4774A]">
                                {item.label}
                              </p>
                              <p className="font-mono text-[11px] text-[#A7B39A]">
                                {item.note}
                              </p>
                            </div>
                          </div>
                          <ArrowUpRight className="h-4 w-4 text-[#A7B39A] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#C4774A]" />
                        </Link>
                      </motion.div>
                    );
                  })}
                </nav>
              </div>

              <div className="mt-10 flex flex-col justify-between gap-4 border-t border-[#A7B39A]/18 pt-6 text-xs text-[#A7B39A] sm:flex-row sm:items-center">
                <p className="font-mono">
                  {settings.department_name} • {settings.ieee_section}
                </p>
                <div className="flex items-center gap-4 font-mono">
                  <a
                    href={`mailto:${settings.contact_email}`}
                    className="text-[#F3EFE5] hover:text-[#C4774A]"
                  >
                    {settings.contact_email}
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
