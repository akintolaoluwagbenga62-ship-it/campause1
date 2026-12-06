import { motion, useReducedMotion } from 'framer-motion'

import { cn } from '../../lib/cn'
import { EASE_OUT } from '../../lib/motion'

type KeywordUnderlineProps = {
  children: string
  /** Color of the drawn SVG stroke. */
  tone?: 'primary' | 'accent' | 'gold' | 'lime'
  /** Optional delay in seconds before the stroke draws in. */
  delay?: number
  className?: string
}

const strokeColors: Record<NonNullable<KeywordUnderlineProps['tone']>, string> = {
  primary: 'var(--color-primary)',
  accent: 'var(--color-accent)',
  gold: 'var(--color-gold)',
  lime: 'var(--color-lime)',
}

/**
 * Editorial keyword treatment: Instrument Serif italic paired with a
 * hand-drawn SVG underline that animates in via `pathLength`.
 */
export function KeywordUnderline({
  children,
  tone = 'primary',
  delay = 0.35,
  className,
}: KeywordUnderlineProps) {
  const reduce = useReducedMotion()

  return (
    <span
      className={cn(
        'relative inline-block font-serif italic font-normal tracking-[-0.015em] text-[1.08em]',
        className,
      )}
    >
      <span className="relative z-10">{children}</span>
      <svg
        aria-hidden="true"
        viewBox="0 0 220 18"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -bottom-[0.08em] left-0 z-0 h-[0.26em] w-full overflow-visible"
        fill="none"
      >
        <motion.path
          d="M3 13.5C58 5.2 142 3.8 217 11.5"
          stroke={strokeColors[tone]}
          strokeWidth="4.2"
          strokeLinecap="round"
          initial={reduce ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0.4 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={
            reduce
              ? { duration: 0.01 }
              : { duration: 0.85, delay, ease: EASE_OUT }
          }
        />
      </svg>
    </span>
  )
}
