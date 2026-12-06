import { cn } from '../../lib/cn'
import { storeLinks } from '../../config/site'

/** Apple mark, drawn to the standard silhouette. */
function AppleMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M16.36 12.72c-.02-2.28 1.86-3.37 1.95-3.43-1.06-1.55-2.71-1.76-3.3-1.79-1.4-.14-2.73.82-3.44.82-.72 0-1.81-.8-2.98-.78-1.53.02-2.94.89-3.73 2.26-1.59 2.76-.41 6.85 1.14 9.09.76 1.1 1.66 2.33 2.85 2.28 1.14-.05 1.57-.74 2.95-.74s1.77.74 2.98.72c1.23-.02 2.01-1.12 2.76-2.22.87-1.27 1.23-2.5 1.25-2.57-.03-.01-2.4-.92-2.43-3.64ZM14.13 6.1c.63-.76 1.05-1.82.94-2.87-.9.04-2 .6-2.65 1.36-.58.67-1.09 1.75-.95 2.78 1.01.08 2.03-.51 2.66-1.27Z" />
    </svg>
  )
}

/** Android robot mark. */
function AndroidMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M6.1 9.3h11.8c.5 0 .9.4.9.9v7.5a2.6 2.6 0 0 1-2.6 2.6H7.8a2.6 2.6 0 0 1-2.6-2.6v-7.5c0-.5.4-.9.9-.9Zm-2.3.2c.7 0 1.2.5 1.2 1.2v5.2a1.2 1.2 0 0 1-2.4 0v-5.2c0-.7.5-1.2 1.2-1.2Zm16.4 0c.7 0 1.2.5 1.2 1.2v5.2a1.2 1.2 0 0 1-2.4 0v-5.2c0-.7.5-1.2 1.2-1.2ZM8.6 8.1 7.5 6.2a.35.35 0 0 1 .6-.36l1.16 2a6.2 6.2 0 0 1 1.68-.23c.6 0 1.16.08 1.69.23l1.15-2a.35.35 0 1 1 .6.36L13.3 8.1a4.9 4.9 0 0 1 2.5 3.1H7.1a4.9 4.9 0 0 1 2.5-3.1Zm1.15 1.6a.62.62 0 1 0 0-1.24.62.62 0 0 0 0 1.24Zm4.1 0a.62.62 0 1 0 0-1.24.62.62 0 0 0 0 1.24ZM8.6 19.1h6.8v2.5a1.2 1.2 0 0 1-2.4 0v-2.5h-.55v2.5a1.2 1.2 0 0 1-2.4 0v-2.5H8.6Z" />
    </svg>
  )
}

type Store = 'apple' | 'android'

const meta: Record<
  Store,
  { href: string; kicker: string; label: string; Mark: typeof AppleMark }
> = {
  apple: { href: storeLinks.apple, kicker: 'Download on the', label: 'App Store', Mark: AppleMark },
  android: {
    href: storeLinks.android,
    kicker: 'Get it on',
    label: 'Google Play',
    Mark: AndroidMark,
  },
}

/**
 * A store button. When the listing URL has not been configured it renders as a
 * disabled "coming soon" badge — it never links to a guessed destination.
 */
export function StoreButton({
  store,
  tone = 'dark',
  className,
}: {
  store: Store
  tone?: 'dark' | 'light'
  className?: string
}) {
  const { href, kicker, label, Mark } = meta[store]
  const isLight = tone === 'light'
  const available = href.length > 0

  const content = (
    <>
      <Mark className="size-6 shrink-0" />
      <span className="flex flex-col items-start leading-none">
        <span
          className={cn(
            'text-[9.5px] font-semibold uppercase tracking-[0.08em]',
            isLight ? 'text-ink/55' : 'text-white/65',
          )}
        >
          {kicker}
        </span>
        <span className="mt-1 text-[15px] font-extrabold tracking-[-0.02em]">{label}</span>
      </span>
      {!available && (
        <span
          className={cn(
            'ml-1 rounded-full px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.06em]',
            isLight ? 'bg-ink/[0.07] text-ink/60' : 'bg-white/15 text-white/80',
          )}
        >
          Soon
        </span>
      )}
    </>
  )

  const shell = cn(
    'group inline-flex h-[58px] items-center gap-2.5 rounded-[18px] px-4 transition-all duration-200',
    isLight
      ? 'bg-white text-ink ring-1 ring-line hover:-translate-y-0.5 hover:shadow-lift'
      : 'bg-ink text-white ring-1 ring-white/10 hover:-translate-y-0.5 hover:bg-ink-soft',
    className,
  )

  if (!available) {
    return (
      <span
        className={cn(shell, 'cursor-default opacity-70')}
        aria-label={`${label} — coming soon`}
        title="Listing not published yet"
      >
        {content}
      </span>
    )
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={shell}
      aria-label={`Download Campause on ${label}`}
    >
      {content}
    </a>
  )
}

/** The pair of store buttons, used in the hero and the download section. */
export function StoreButtons({
  tone = 'dark',
  className,
}: {
  tone?: 'dark' | 'light'
  className?: string
}) {
  return (
    <div className={cn('flex flex-wrap items-center gap-3', className)}>
      <StoreButton store="apple" tone={tone} />
      <StoreButton store="android" tone={tone} />
    </div>
  )
}
