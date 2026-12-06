import { cn } from '../../lib/cn'

type LogoProps = {
  /** White treatment for dark backgrounds. */
  tone?: 'dark' | 'light'
  className?: string
  compact?: boolean
}

/**
 * Campause mark: a pause bar sitting inside a rounded speech bubble — the
 * "campause" idea in one glyph (a hangout, paused). Drawn, not a stock icon.
 */
export function Logo({ tone = 'dark', className, compact = false }: LogoProps) {
  const light = tone === 'light'

  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <span
        aria-hidden="true"
        className="relative grid size-9 shrink-0 place-items-center rounded-[13px] bg-[linear-gradient(145deg,#5b52f0_0%,#4f46e5_45%,#7c3aed_100%)] shadow-[0_6px_16px_-8px_rgba(79,70,229,0.85)]"
      >
        <svg viewBox="0 0 24 24" className="size-[19px]" fill="none">
          <path
            d="M7.2 5.4h9.6a2.6 2.6 0 0 1 2.6 2.6v5.6a2.6 2.6 0 0 1-2.6 2.6h-4.1l-3.3 2.6a.7.7 0 0 1-1.1-.55v-2.1A2.6 2.6 0 0 1 4.6 13.6V8a2.6 2.6 0 0 1 2.6-2.6Z"
            fill="rgba(255,255,255,0.18)"
            stroke="white"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <rect x="9.3" y="8.6" width="1.9" height="5" rx="0.95" fill="white" />
          <rect x="12.8" y="8.6" width="1.9" height="5" rx="0.95" fill="white" />
        </svg>
      </span>

      {!compact && (
        <span
          className={cn(
            'text-[19px] font-extrabold tracking-[-0.045em]',
            light ? 'text-white' : 'text-ink',
          )}
        >
          Cam<span className={light ? 'text-lime' : 'text-primary'}>pause</span>
        </span>
      )}
    </span>
  )
}
