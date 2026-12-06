import { useReducedMotion, type Variants } from 'framer-motion'

/**
 * Shared Framer Motion variants. Every helper collapses to a simple fade when
 * the operating system requests reduced motion.
 */

export const EASE_OUT = [0.22, 1, 0.36, 1] as const

export function useRevealVariants(): {
  container: Variants
  item: Variants
  fadeUp: Variants
} {
  const reduce = useReducedMotion()

  if (reduce) {
    const plain: Variants = {
      hidden: { opacity: 0 },
      visible: { opacity: 1, transition: { duration: 0.25 } },
    }
    return { container: plain, item: plain, fadeUp: plain }
  }

  return {
    container: {
      hidden: {},
      visible: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
    },
    item: {
      hidden: { opacity: 0, y: 22 },
      visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.7, ease: EASE_OUT },
      },
    },
    fadeUp: {
      hidden: { opacity: 0, y: 32 },
      visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.8, ease: EASE_OUT },
      },
    },
  }
}
