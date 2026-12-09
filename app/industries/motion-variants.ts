import type { Variants } from "framer-motion";

/**
 * Scroll-triggered fade-in-up timing matched to the NewRocket industries page:
 * opacity 0 + y 40px -> opacity 1 + y 0, 0.8s power2.out, 0.15s order stagger.
 */
export const FADE_UP_EASE = [0.22, 0.61, 0.36, 1] as const;

export const FADE_UP_VIEWPORT = {
  once: true,
  margin: "0px 0px -15% 0px",
} as const;

export const fadeUpVariant = (delay = 0): Variants => ({
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      delay,
      ease: FADE_UP_EASE,
    },
  },
});

export const staggerContainer = (
  staggerChildren = 0.15,
  delayChildren = 0
): Variants => ({
  hidden: {},
  show: {
    transition: {
      staggerChildren,
      delayChildren,
    },
  },
});
