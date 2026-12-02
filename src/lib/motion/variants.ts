import type { Variants } from "framer-motion";

export const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.05,
} as const;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASE_EDITORIAL },
  },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.5, ease: EASE_EDITORIAL },
  },
};

export const slideLeft: Variants = {
  hidden: { opacity: 0, x: 32 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.65, ease: EASE_EDITORIAL },
  },
};

export const slideRight: Variants = {
  hidden: { opacity: 0, x: -32 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.65, ease: EASE_EDITORIAL },
  },
};

export const scaleReveal: Variants = {
  hidden: { opacity: 0, scale: 0.94 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.55, ease: EASE_EDITORIAL },
  },
};

export const imageReveal: Variants = {
  hidden: {
    opacity: 0,
    clipPath: "inset(8% 0% 8% 0% round 12px)",
    scale: 1.06,
  },
  visible: {
    opacity: 1,
    clipPath: "inset(0% 0% 0% 0% round 12px)",
    scale: 1,
    transition: { duration: 0.75, ease: EASE_EDITORIAL },
  },
};

export const lineReveal: Variants = {
  hidden: { opacity: 0, y: "100%" },
  visible: (custom = 0) => ({
    opacity: 1,
    y: "0%",
    transition: {
      duration: 0.68,
      delay: custom * 0.09,
      ease: EASE_EDITORIAL,
    },
  }),
};

export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: (staggerDelay = 0.07) => ({
    opacity: 1,
    transition: {
      staggerChildren: staggerDelay,
      delayChildren: 0.05,
    },
  }),
};

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.52, ease: EASE_EDITORIAL },
  },
};

export const modalBackdrop: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.24 } },
  exit: { opacity: 0, transition: { duration: 0.2 } },
};

export const modalPanel: Variants = {
  hidden: { opacity: 0, scale: 0.95, y: 12 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.3, ease: EASE_EDITORIAL },
  },
  exit: {
    opacity: 0,
    scale: 0.96,
    y: 8,
    transition: { duration: 0.2, ease: EASE_EDITORIAL },
  },
};

export const MOTION_VARIANT_MAP = {
  fadeUp,
  fadeIn,
  slideLeft,
  slideRight,
  scaleReveal,
  imageReveal,
} as const;

export type MotionVariantName = keyof typeof MOTION_VARIANT_MAP;
