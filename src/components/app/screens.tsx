import { cn } from '../../lib/cn'

export type AppScreen = 'discover' | 'event' | 'ticket'

type ScreenProps = {
  screen: AppScreen
  /** Native design size of every screen; the frame scales down from here. */
  width?: number
  height?: number
  className?: string
}

/**
 * Branded previews of the Campause interface.
 *
 * These are ABSTRACT compositions — soft shapes and skeleton lines rather than
 * invented student names, venues or events. Nothing here claims to depict real
 * listings, so the page never shows fabricated content.
 */
export function ScaledScreen({ screen, width = 286, height = 520, className }: ScreenProps) {
  const scale = `calc(100cqw / ${width})`
  return (
    <div
      className={cn('relative overflow-hidden', className)}
      style={{ width: '100%', height: '100%', containerType: 'inline-size' }}
    >
      <div
        className="origin-top-left"
        style={{ width, height, transform: `scale(${scale})` }}
        data-screen={screen}
      >
        {screen === 'discover' && <DiscoverPreview />}
        {screen === 'event' && <EventPreview />}
        {screen === 'ticket' && <TicketPreview />}
      </div>
    </div>
  )
}

/* ------------------------------- shared bits ------------------------------ */

function Avatar({ className, tone = 'primary' }: { className?: string; tone?: 'primary' | 'accent' | 'lime' }) {
  const tones = {
    primary: 'bg-[linear-gradient(140deg,#6d64f5,#4f46e5)]',
    accent: 'bg-[linear-gradient(140deg,#ff8a6b,#ff6b4a)]',
    lime: 'bg-[linear-gradient(140deg,#e4f98c,#d8f36b)]',
  }
  return <span className={cn('rounded-full', tones[tone], className)} aria-hidden="true" />
}

function Pill({
  w,
  tone = 'soft',
}: {
  w: number | string
  tone?: 'soft' | 'brand' | 'ink'
}) {
  const tones = {
    soft: 'bg-surface-low',
    brand: 'bg-primary',
    ink: 'bg-ink/10',
  }
  return (
    <span
      className={cn('block h-[9px] rounded-full', tones[tone])}
      style={{ width: typeof w === 'number' ? w : w }}
      aria-hidden="true"
    />
  )
}

function TabBar({ active }: { active: number }) {
  return (
    <div className="mt-auto flex items-center justify-around border-t border-line/70 bg-white px-3 pb-5 pt-3">
      {[0, 1, 2, 3, 4].map((i) => (
        <div key={i} className="flex flex-col items-center gap-1">
          <span
            className={cn(
              'block size-[17px] rounded-[6px]',
              i === active ? 'bg-primary' : 'bg-line-strong/60',
            )}
          />
          <span
            className={cn(
              'block h-[4px] w-4 rounded-full',
              i === active ? 'bg-primary/50' : 'bg-line-strong/40',
            )}
          />
        </div>
      ))}
    </div>
  )
}

/* -------------------------------- screens -------------------------------- */

function DiscoverPreview() {
  return (
    <div className="flex h-full flex-col bg-white">
      <div className="flex items-center justify-between px-5 pt-3">
        <div className="space-y-1.5">
          <Pill w={54} tone="ink" />
          <Pill w={84} tone="brand" />
        </div>
        <Avatar className="size-8" tone="accent" />
      </div>

      <div className="mx-5 mt-4 flex items-center gap-2 rounded-[14px] bg-surface px-3 py-2.5">
        <span className="size-3 rounded-full border-[1.6px] border-faint/70" aria-hidden="true" />
        <Pill w={92} />
      </div>

      <div className="mt-3 flex gap-1.5 px-5">
        <span className="rounded-full bg-ink px-2.5 py-[5px]">
          <Pill w={18} tone="soft" />
        </span>
        {[26, 22, 30].map((w) => (
          <span key={w} className="rounded-full bg-surface-low px-2.5 py-[5px]">
            <Pill w={w} />
          </span>
        ))}
      </div>

      {/* Featured card */}
      <div className="relative mx-5 mt-3.5 h-[128px] overflow-hidden rounded-[20px] bg-[linear-gradient(140deg,#5b52f0_0%,#4f46e5_45%,#7c3aed_100%)]">
        <span className="absolute -right-5 -top-7 size-24 rounded-full bg-white/12" aria-hidden="true" />
        <span className="absolute bottom-3 right-4 size-8 rounded-[10px] bg-lime/90" aria-hidden="true" />
        <div className="relative flex h-full flex-col justify-end p-4">
          <span className="mb-2 block h-[6px] w-16 rounded-full bg-white/40" />
          <span className="block h-[13px] w-36 rounded-full bg-white/95" />
          <span className="mt-2 block h-[8px] w-24 rounded-full bg-white/45" />
        </div>
      </div>

      {/* List rows */}
      <div className="mt-4 space-y-3 px-5">
        {[
          { tone: 'linear-gradient(135deg,#ffe4a3,#f5a524)', w: 108 },
          { tone: 'linear-gradient(135deg,#ffd9cf,#ff6b4a)', w: 88 },
          { tone: 'linear-gradient(135deg,#e3f7a8,#c8e85c)', w: 96 },
        ].map((row) => (
          <div key={row.tone} className="flex items-center gap-3">
            <span
              className="size-[46px] shrink-0 rounded-[14px]"
              style={{ backgroundImage: row.tone }}
              aria-hidden="true"
            />
            <div className="flex-1 space-y-1.5">
              <Pill w={row.w} tone="ink" />
              <Pill w={62} />
            </div>
            <span className="size-6 rounded-full border border-line" aria-hidden="true" />
          </div>
        ))}
      </div>

      <TabBar active={1} />
    </div>
  )
}

function EventPreview() {
  return (
    <div className="relative flex h-full flex-col bg-white">
      <div className="relative h-[196px] overflow-hidden rounded-b-[32px] bg-[linear-gradient(150deg,#1b1d2e_0%,#3a2c6e_55%,#5b52f0_135%)]">
        <span className="absolute left-5 top-5 size-2 rounded-full bg-white/70" aria-hidden="true" />
        <span className="absolute right-8 top-9 size-1.5 rounded-full bg-lime" aria-hidden="true" />
        <span
          className="absolute -bottom-10 left-1/3 size-32 rounded-full bg-primary/60 blur-2xl"
          aria-hidden="true"
        />
        <span className="absolute right-5 top-4 grid size-8 place-items-center rounded-full bg-white/15 backdrop-blur">
          <span className="block size-2 rounded-full border-[1.6px] border-white/90" />
        </span>
        <div className="absolute inset-x-5 bottom-5">
          <span className="block h-[6px] w-20 rounded-full bg-white/35" />
          <span className="mt-2.5 block h-[15px] w-44 rounded-full bg-white/95" />
          <span className="mt-2 block h-[7px] w-28 rounded-full bg-white/40" />
        </div>
      </div>

      <div className="flex-1 px-5 pt-4">
        <div className="flex gap-2">
          <span className="rounded-full bg-lime/70 px-3 py-1.5">
            <Pill w={34} tone="ink" />
          </span>
          <span className="rounded-full bg-primary-soft px-3 py-1.5">
            <Pill w={44} tone="brand" />
          </span>
        </div>

        <div className="mt-4 space-y-2.5">
          <Pill w="100%" />
          <Pill w="100%" />
          <Pill w="68%" />
        </div>

        <div className="mt-5 flex items-center gap-2">
          <div className="flex -space-x-2">
            <Avatar className="size-7 ring-2 ring-white" />
            <Avatar className="size-7 ring-2 ring-white" tone="accent" />
            <Avatar className="size-7 ring-2 ring-white" tone="lime" />
          </div>
          <Pill w={70} />
        </div>
      </div>

      <div className="px-5 pb-5">
        <div className="flex h-[46px] items-center justify-between rounded-full bg-ink pl-5 pr-1.5">
          <Pill w={54} tone="soft" />
          <span className="grid size-9 place-items-center rounded-full bg-[linear-gradient(135deg,#5b52f0,#7c3aed)]">
            <span className="block size-2 border-r-[1.8px] border-t-[1.8px] border-white rotate-45" />
          </span>
        </div>
      </div>
    </div>
  )
}

function TicketPreview() {
  return (
    <div className="flex h-full flex-col bg-cream">
      <div className="flex items-center justify-between px-5 pt-3">
        <Pill w={72} tone="ink" />
        <Avatar className="size-7" tone="lime" />
      </div>

      <div className="mx-5 mt-4 overflow-hidden rounded-[24px] bg-white shadow-[0_20px_44px_-28px_rgba(40,32,120,0.5)]">
        <div className="relative bg-[linear-gradient(140deg,#5b52f0_0%,#4f46e5_45%,#7c3aed_100%)] px-4 pb-6 pt-4">
          <span className="absolute -right-6 -top-8 size-24 rounded-full bg-white/12" aria-hidden="true" />
          <span className="block h-[6px] w-16 rounded-full bg-white/40" />
          <span className="mt-2.5 block h-[14px] w-40 rounded-full bg-white/95" />
          <span className="mt-2 block h-[7px] w-24 rounded-full bg-white/45" />
        </div>

        {/* Perforation */}
        <div className="relative">
          <span
            className="absolute -left-3 top-0 size-6 -translate-y-1/2 rounded-full bg-cream"
            aria-hidden="true"
          />
          <span
            className="absolute -right-3 top-0 size-6 -translate-y-1/2 rounded-full bg-cream"
            aria-hidden="true"
          />
          <div className="border-t-2 border-dashed border-line" />
        </div>

        <div className="flex flex-col items-center px-4 py-5">
          <QRBlock />
          <div className="mt-4 grid w-full grid-cols-3 gap-2">
            {[0, 1, 2].map((i) => (
              <div key={i} className="space-y-1.5 rounded-[12px] bg-surface px-2.5 py-2">
                <Pill w={20} />
                <Pill w={30} tone="ink" />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-5 mt-4 flex items-center justify-between rounded-[18px] bg-white px-4 py-3">
        <div className="space-y-1.5">
          <Pill w={58} tone="ink" />
          <Pill w={40} />
        </div>
        <span className="grid size-8 place-items-center rounded-full bg-lime">
          <span className="block size-2.5 rounded-[3px] bg-ink/70" />
        </span>
      </div>

      <TabBar active={3} />
    </div>
  )
}

/**
 * A decorative QR-like pattern. Deterministic (no randomness) so it renders the
 * same everywhere, and explicitly not scannable — it is a visual, not a ticket.
 */
function QRBlock() {
  const size = 9
  const cells = Array.from({ length: size * size }, (_, i) => {
    const x = i % size
    const y = Math.floor(i / size)
    const finder =
      (x < 3 && y < 3) || (x > size - 4 && y < 3) || (x < 3 && y > size - 4)
    const fill = finder || (x * 7 + y * 13 + ((x * y) % 5)) % 3 === 0
    return fill
  })

  return (
    <div
      className="grid size-[104px] grid-cols-9 gap-[3px] rounded-xl bg-white p-2 ring-1 ring-line"
      aria-hidden="true"
    >
      {cells.map((on, i) => (
        <span
          key={i}
          className={cn('rounded-[1.5px]', on ? 'bg-ink' : 'bg-transparent')}
        />
      ))}
    </div>
  )
}
