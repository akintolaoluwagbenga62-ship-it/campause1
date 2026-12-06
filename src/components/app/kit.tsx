import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

/**
 * Typographic / pattern tiles stand in for event photography. They are clearly
 * design composition — never presented as photographs of real events.
 */
export type PosterTheme = 'confetti' | 'sunrise' | 'nocturne' | 'gold' | 'violet'

const themes: Record<PosterTheme, { bg: string; fg: string; pattern: ReactNode }> = {
  confetti: {
    bg: 'linear-gradient(135deg,#4648D4 0%,#6B38D4 100%)',
    fg: 'text-white',
    pattern: (
      <>
        <span className="absolute -right-6 -top-8 size-24 rounded-full bg-white/15" />
        <span className="absolute -bottom-10 -left-6 size-28 rounded-full bg-gold/40 blur-[2px]" />
        <span className="absolute right-5 bottom-6 size-3 rotate-45 bg-white/70" />
        <span className="absolute right-14 bottom-12 size-2 rotate-12 bg-white/50" />
      </>
    ),
  },
  sunrise: {
    bg: 'linear-gradient(140deg,#FFF7E6 0%,#FFE3B8 45%,#FFC876 100%)',
    fg: 'text-[#825100]',
    pattern: (
      <>
        <span className="absolute -right-10 -top-10 size-28 rounded-full bg-white/70" />
        <span className="absolute bottom-4 left-4 h-10 w-24 rounded-full bg-white/50 blur-[1px]" />
      </>
    ),
  },
  nocturne: {
    bg: 'linear-gradient(150deg,#1C1E33 0%,#3A2C6E 55%,#6B38D4 130%)',
    fg: 'text-white',
    pattern: (
      <>
        <span className="absolute left-4 top-4 size-1.5 rounded-full bg-white/80" />
        <span className="absolute left-12 top-8 size-1 rounded-full bg-white/60" />
        <span className="absolute right-6 top-12 size-1.5 rounded-full bg-gold" />
        <span className="absolute right-12 bottom-8 size-1 rounded-full bg-white/50" />
        <span className="absolute -bottom-8 left-8 size-20 rounded-full bg-primary/50 blur-xl" />
      </>
    ),
  },
  gold: {
    bg: 'linear-gradient(130deg,#F59E0B 0%,#FBBF24 45%,#FDE68A 100%)',
    fg: 'text-[#4A2E00]',
    pattern: (
      <>
        <span className="absolute -left-4 top-6 size-16 rounded-full border-[6px] border-white/35" />
        <span className="absolute -right-6 bottom-0 size-20 rounded-full border-[6px] border-white/30" />
      </>
    ),
  },
  violet: {
    bg: 'linear-gradient(135deg,#F4F2FF 0%,#E3DEFF 100%)',
    fg: 'text-[#3B2E8F]',
    pattern: (
      <>
        <span className="absolute inset-x-0 top-0 h-full bg-[repeating-linear-gradient(135deg,rgba(70,72,212,0.10)_0_8px,transparent_8px_16px)]" />
        <span className="absolute right-3 bottom-3 size-6 rounded-lg bg-white/70 rotate-12" />
      </>
    ),
  },
}

type PosterTileProps = {
  theme: PosterTheme
  kicker?: string
  title?: string
  className?: string
  children?: ReactNode
}

export function PosterTile({ theme, kicker, title, className, children }: PosterTileProps) {
  const t = themes[theme]
  return (
    <div
      className={cn('relative isolate overflow-hidden', className)}
      style={{ backgroundImage: t.bg }}
      aria-hidden="true"
    >
      {t.pattern}
      <div className={cn('relative flex h-full flex-col justify-between p-3', t.fg)}>
        {kicker && (
          <span className="text-[8px] font-bold uppercase tracking-[0.16em] opacity-80">
            {kicker}
          </span>
        )}
        {title && (
          <span className="text-[13px] font-extrabold leading-[1.05] tracking-[-0.03em]">
            {title}
          </span>
        )}
        {children}
      </div>
    </div>
  )
}

/** A little "student" avatar stack drawn with initials. */
const avatarStyles = [
  'bg-[#4648D4] text-white',
  'bg-[#F59E0B] text-white',
  'bg-[#6B38D4] text-white',
  'bg-[#0EA5A0] text-white',
  'bg-[#F4F2FF] text-primary',
]

export function AvatarStack({ names, max = 4 }: { names: string[]; max?: number }) {
  const shown = names.slice(0, max)
  return (
    <div className="flex items-center" aria-hidden="true">
      {shown.map((n, i) => (
        <span
          key={n}
          className={cn(
            'grid size-6 place-items-center rounded-full text-[8px] font-bold ring-2 ring-white',
            avatarStyles[i % avatarStyles.length],
            i > 0 && '-ml-2',
          )}
        />
      ))}
    </div>
  )
}

export function TabBar({ active = 'Home' }: { active?: 'Home' | 'Discover' | 'Events' | 'Chat' | 'Profile' }) {
  const tabs: Array<{ name: NonNullable<typeof active>; d: string }> = [
    { name: 'Home', d: 'M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1v-9.5Z' },
    { name: 'Discover', d: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z M15.5 8.5l-2 5-5 2 2-5 5-2Z' },
    { name: 'Events', d: 'M5 8h14a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1Z M8 4v4 M16 4v4 M4 12h16' },
    { name: 'Chat', d: 'M20 12a7 7 0 0 1-10.3 6.2L5 20l1.4-4.2A7 7 0 1 1 20 12Z' },
    { name: 'Profile', d: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z M4 21a8 8 0 0 1 16 0' },
  ]
  return (
    <div className="mt-auto flex items-center justify-around border-t border-line/80 bg-white px-2 pb-4 pt-2">
      {tabs.map((t) => {
        const isActive = t.name === active
        return (
          <span
            key={t.name}
            className={cn(
              'flex flex-col items-center gap-0.5 text-[7.5px] font-semibold',
              isActive ? 'text-primary' : 'text-muted/55',
            )}
            aria-hidden="true"
          >
            <svg viewBox="0 0 24 24" className="size-[15px]" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
              <path d={t.d} />
            </svg>
            {t.name}
          </span>
        )
      })}
    </div>
  )
}

export function SectionLabel({ children, action }: { children: ReactNode; action?: string }) {
  return (
    <div className="mb-2 flex items-center justify-between">
      <p className="text-[10.5px] font-extrabold tracking-[-0.01em] text-ink">{children}</p>
      {action && <p className="text-[8px] font-semibold text-primary">{action}</p>}
    </div>
  )
}
