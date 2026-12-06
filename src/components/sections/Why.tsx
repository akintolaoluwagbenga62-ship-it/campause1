import { motion } from 'framer-motion'
import { Compass, Ticket, MessageCircle, BellRing } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

import { cn } from '../../lib/cn'
import { useRevealVariants } from '../../lib/motion'
import { Container, Section } from '../layout/Container'
import { KeywordUnderline } from '../ui/KeywordUnderline'

type Card = {
  icon: LucideIcon
  step: string
  title: string
  body: string
  /** Optional accent panel colour. */
  tone: 'brand' | 'accent' | 'lime' | 'ink'
}

const cards: Card[] = [
  {
    icon: Compass,
    step: '01',
    title: 'Find it before it happens',
    body: 'Browse what is coming up across campus in one feed instead of piecing it together from posters and group chats.',
    tone: 'brand',
  },
  {
    icon: Ticket,
    step: '02',
    title: 'Your ticket in a tap',
    body: 'Grab a pass in seconds and keep it on your phone. Show it at the gate and you are in.',
    tone: 'accent',
  },
  {
    icon: MessageCircle,
    step: '03',
    title: 'Ask the people running it',
    body: 'Questions about a venue, a time or a dress code go straight to the organisers — not a phone number you cannot find.',
    tone: 'lime',
  },
  {
    icon: BellRing,
    step: '04',
    title: 'Never miss a good night',
    body: 'Follow what you care about and get told when something worth leaving the hostel for is announced.',
    tone: 'ink',
  },
]

const toneStyles: Record<Card['tone'], { panel: string; icon: string; step: string }> = {
  brand: {
    panel: 'bg-[linear-gradient(150deg,#6063ee_0%,#4648d4_52%,#3a3cbe_100%)]',
    icon: 'bg-white/15 text-white ring-1 ring-white/15',
    step: 'text-white/45',
  },
  accent: {
    panel: 'bg-[linear-gradient(150deg,#ff9878_0%,#ff6b4a_100%)]',
    icon: 'bg-white/20 text-white ring-1 ring-white/20',
    step: 'text-white/55',
  },
  lime: {
    panel: 'bg-[linear-gradient(150deg,#eaf9a3_0%,#d8f36b_100%)]',
    icon: 'bg-ink/10 text-ink ring-1 ring-ink/10',
    step: 'text-ink/40',
  },
  ink: {
    panel: 'bg-[linear-gradient(150deg,#272a3d_0%,#191b28_100%)]',
    icon: 'bg-white/12 text-white ring-1 ring-white/15',
    step: 'text-white/40',
  },
}

export function Why() {
  const { container, item } = useRevealVariants()

  return (
    <Section id="why" labelledBy="why-heading">
      <Container>
        <div className="mx-auto max-w-[740px] text-center">
          <span className="eyebrow">Why Campause</span>
          <h2 id="why-heading" className="display-lg mt-5 text-ink">
            The campus is already buzzing.
            <br className="hidden sm:block" /> It just needed somewhere to{' '}
            <KeywordUnderline tone="accent" delay={0.2}>
              land.
            </KeywordUnderline>
          </h2>
          <p className="lead mx-auto mt-5 max-w-[34rem] text-muted">
            Posters fade, group chats scroll, and the best night on campus is over before
            you hear about it. Campause keeps all of it in one calm place.
          </p>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {cards.map(({ icon: Icon, step, title, body, tone }) => (
            <motion.article
              key={title}
              variants={item}
              className={cn(
                'group relative flex flex-col overflow-hidden rounded-[28px] p-6 transition-transform duration-300 hover:-translate-y-1.5',
                'shadow-[0_18px_40px_-28px_rgba(25,27,40,0.45)]',
                toneStyles[tone].panel,
              )}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-8 -top-10 size-28 rounded-full bg-white/10 transition-transform duration-500 group-hover:scale-125"
              />
              <div className="flex items-center justify-between">
                <span
                  className={cn(
                    'grid size-11 place-items-center rounded-[15px] backdrop-blur',
                    toneStyles[tone].icon,
                  )}
                >
                  <Icon aria-hidden="true" className="size-5" strokeWidth={2} />
                </span>
                <span className={cn('font-serif text-[22px] italic leading-none', toneStyles[tone].step)}>
                  {step}
                </span>
              </div>
              <h3
                className={cn(
                  'mt-7 text-[17px] font-extrabold leading-snug tracking-[-0.025em]',
                  tone === 'lime' ? 'text-ink' : 'text-white',
                )}
              >
                {title}
              </h3>
              <p
                className={cn(
                  'mt-2.5 text-[13.5px] leading-relaxed',
                  tone === 'lime' ? 'text-ink/75' : 'text-white/80',
                )}
              >
                {body}
              </p>
            </motion.article>
          ))}
        </motion.div>
      </Container>
    </Section>
  )
}
