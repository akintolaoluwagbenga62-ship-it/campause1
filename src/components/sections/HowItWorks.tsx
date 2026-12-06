import { motion } from 'framer-motion'

import { useRevealVariants } from '../../lib/motion'
import { Container, Section } from '../layout/Container'
import { KeywordUnderline } from '../ui/KeywordUnderline'

const steps = [
  {
    n: '01',
    title: 'Open Campause',
    body: 'Land on everything happening across campus — filtered to what is actually relevant to you.',
  },
  {
    n: '02',
    title: 'Pick what you are into',
    body: 'Read the details, see who else is going, and get your pass in a tap.',
  },
  {
    n: '03',
    title: 'Show up and get in',
    body: 'Your ticket lives in the app. Show it at the gate and enjoy the night.',
  },
]

export function HowItWorks() {
  const { container, item } = useRevealVariants()

  return (
    <Section id="how" labelledBy="how-heading" className="bg-cream">
      <Container>
        <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <span className="eyebrow">How it works</span>
            <h2 id="how-heading" className="display-lg mt-5 text-ink">
              Three steps.
              <br /> One less thing to{' '}
              <KeywordUnderline tone="primary" delay={0.2}>
                worry about.
              </KeywordUnderline>
            </h2>
            <p className="lead mt-5 max-w-[26rem] text-muted">
              No account forms to fight through, no mystery links. Just the thing you came
              for, in the fewest taps possible.
            </p>
          </div>

          <motion.ol
            variants={container}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            className="relative space-y-4"
          >
            {steps.map((s, i) => (
              <motion.li
                key={s.n}
                variants={item}
                className="group relative flex gap-5 rounded-[28px] bg-white p-6 shadow-soft ring-1 ring-line/80 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift sm:gap-6 sm:p-7"
              >
                <span
                  className={
                    'grid size-12 shrink-0 place-items-center rounded-[18px] font-serif text-[20px] italic transition-transform duration-300 group-hover:scale-105 ' +
                    (i === 0
                      ? 'bg-[linear-gradient(140deg,var(--color-primary-container),var(--color-primary))] text-white shadow-brand'
                      : 'bg-surface-low text-primary ring-1 ring-line')
                  }
                >
                  {s.n}
                </span>
                <div className="pt-0.5">
                  <h3 className="text-[18px] font-extrabold tracking-[-0.03em] text-ink">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-muted">{s.body}</p>
                </div>
              </motion.li>
            ))}
          </motion.ol>
        </div>
      </Container>
    </Section>
  )
}
