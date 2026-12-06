import { motion, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

type PhoneMockupProps = {
  children: ReactNode
  className?: string
  /** Gentle idle float — disabled for reduced motion. */
  float?: boolean
  label?: string
}

/**
 * A physical-feeling device frame. The screen content is provided by the
 * illustrated UI previews in `src/components/app/`.
 */
export function PhoneMockup({ children, className, float = false, label }: PhoneMockupProps) {
  const reduce = useReducedMotion()

  return (
    <div
      className={cn('relative', className)}
      role="img"
      aria-label={label ?? 'Illustration of the OAU Events mobile application'}
    >
      <motion.div
        animate={float && !reduce ? { y: [0, -12, 0] } : undefined}
        transition={
          float
            ? { duration: 7, repeat: Infinity, ease: 'easeInOut' }
            : undefined
        }
        className={cn(
          'relative mx-auto w-full max-w-[300px] rounded-[2.6rem] bg-[#0e0f18] p-[9px]',
          'shadow-[0_1px_0_0_rgba(255,255,255,0.18)_inset,0_2px_6px_rgba(16,16,32,0.18),0_44px_80px_-40px_rgba(35,31,110,0.55)]',
        )}
      >
        {/* Side buttons */}
        <span aria-hidden="true" className="absolute -left-[2px] top-28 h-12 w-[3px] rounded-l bg-[#2b2d3d]" />
        <span aria-hidden="true" className="absolute -left-[2px] top-[11.5rem] h-12 w-[3px] rounded-l bg-[#2b2d3d]" />
        <span aria-hidden="true" className="absolute -right-[2px] top-32 h-16 w-[3px] rounded-r bg-[#2b2d3d]" />

        <div className="relative overflow-hidden rounded-[2.1rem] bg-canvas">
          {/* Status bar + dynamic island */}
          <div className="relative flex h-9 items-center justify-between px-5 pt-1.5 text-[10px] font-semibold text-ink">
            <span>9:41</span>
            <span
              aria-hidden="true"
              className="absolute left-1/2 top-2 h-[18px] w-[76px] -translate-x-1/2 rounded-full bg-[#0e0f18]"
            />
            <span aria-hidden="true" className="flex items-center gap-1">
              <svg viewBox="0 0 18 12" className="h-2.5 w-4 fill-ink">
                <rect x="0" y="7" width="3" height="5" rx="1" />
                <rect x="5" y="4.5" width="3" height="7.5" rx="1" />
                <rect x="10" y="2" width="3" height="10" rx="1" />
                <rect x="15" y="0" width="3" height="12" rx="1" opacity=".35" />
              </svg>
              <svg viewBox="0 0 26 12" className="h-2.5 w-[22px] fill-none stroke-ink" strokeWidth="1.2">
                <rect x="1" y="1" width="21" height="10" rx="3" />
                <rect x="3" y="3" width="15" height="6" rx="1.6" className="fill-ink stroke-none" />
                <path d="M24 4v4" strokeLinecap="round" />
              </svg>
            </span>
          </div>
          {children}
        </div>
      </motion.div>
    </div>
  )
}
