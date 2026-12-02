"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Expand, X } from "lucide-react";
import Image from "next/image";
import { useEffect } from "react";
import {
  EASE_EDITORIAL,
  imageReveal,
  modalBackdrop,
  modalPanel,
  VIEWPORT_ONCE,
} from "@/lib/motion/variants";
import { cn } from "@/lib/utils";

interface ImageRevealProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  fill?: boolean;
  priority?: boolean;
  className?: string;
  imgClassName?: string;
  onOpenLightbox?: () => void;
  showExpandHint?: boolean;
}

export function ImageReveal({
  src,
  alt,
  width = 800,
  height = 600,
  fill = false,
  priority = false,
  className,
  imgClassName,
  onOpenLightbox,
  showExpandHint = false,
}: ImageRevealProps) {
  const shouldReduce = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduce ? "visible" : "hidden"}
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      variants={imageReveal}
      onClick={onOpenLightbox}
      className={cn(
        "group relative overflow-hidden rounded-xl border border-[#A7B39A]/20 bg-[#171A17]",
        onOpenLightbox && "cursor-zoom-in",
        className
      )}
    >
      <div
        className={cn(
          "relative w-full overflow-hidden transition-transform duration-500 ease-out group-hover:scale-[1.04]",
          fill ? "h-full" : ""
        )}
      >
        {fill ? (
          <Image
            src={src}
            alt={alt}
            fill
            priority={priority}
            sizes="(max-width: 768px) 100vw, 50vw"
            className={cn("object-cover", imgClassName)}
          />
        ) : (
          <Image
            src={src}
            alt={alt}
            width={width}
            height={height}
            priority={priority}
            className={cn("h-auto w-full object-cover", imgClassName)}
          />
        )}
      </div>

      {showExpandHint && onOpenLightbox && (
        <div className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full border border-[#C4774A]/45 bg-[#171A17]/85 px-3 py-1.5 font-mono text-[11px] text-[#F3EFE5] opacity-90 backdrop-blur-md transition-opacity group-hover:opacity-100">
          <Expand className="h-3.5 w-3.5 text-[#C4774A]" />
          <span>Inspect</span>
        </div>
      )}
    </motion.div>
  );
}

interface LightboxModalProps {
  open: boolean;
  onClose: () => void;
  imageUrl: string;
  title: string;
  subtitle?: string;
}

export function LightboxModal({
  open,
  onClose,
  imageUrl,
  title,
  subtitle,
}: LightboxModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={title}
          variants={modalBackdrop}
          initial="hidden"
          animate="visible"
          exit="exit"
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#171A17]/90 p-4 backdrop-blur-md sm:p-6"
        >
          <motion.div
            variants={modalPanel}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#C4774A]/40 bg-[#1D211C] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#A7B39A]/18 px-5 py-3.5">
              <div>
                <h3 className="font-display text-base font-semibold text-[#F3EFE5] sm:text-lg">
                  {title}
                </h3>
                {subtitle && (
                  <p className="font-mono text-xs text-[#A7B39A]">{subtitle}</p>
                )}
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#A7B39A]/25 bg-[#171A17] text-[#F3EFE5] transition-colors hover:border-[#C4774A] hover:text-[#C4774A]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="relative flex-1 overflow-auto bg-[#121512] p-4 sm:p-6">
              <div className="relative mx-auto flex max-h-[75vh] justify-center">
                <Image
                  src={imageUrl}
                  alt={title}
                  width={1200}
                  height={1600}
                  className="max-h-[72vh] w-auto rounded-lg object-contain"
                />
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
