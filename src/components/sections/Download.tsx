import { motion, useReducedMotion } from 'framer-motion'

import { storeLinks } from '../../config/site'
import { EASE_OUT } from '../../lib/motion'
import { Container, Section } from '../layout/Container'
import { KeywordUnderline } from '../ui/KeywordUnderline'
import { StoreButtons } from '../ui/StoreButtons'

export function Download() {
  const reduce = useReducedMotion()
  const ready = storeLinks.apple.length > 0 || storeLinks.android.length > 0

  return (
    <Section id="download" labelledBy="download-heading">
      <Container>
        <motion.div
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: EASE_OUT }}
          className="relative overflow-hidden rounded-[36px] bg-[linear-gradient(135deg,#191b28_0%,#292668_55%,#4648d4_140%)] px-6 py-14 shadow-float sm:rounded-[44px] sm:px-14 sm:py-16"
        >
          {/* Soft decorative orbs — nothing hard-edged */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-28 size-80 rounded-full bg-white/[0.06]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-32 left-1/4 size-72 rounded-full bg-secondary/35 blur-3xl"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-1/3 top-1/3 size-24 rounded-full bg-lime/20 blur-2xl"
          />

          <div className="relative mx-auto max-w-[640px] text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-white/85 ring-1 ring-white/15">
              Get the app
            </span>

            <h2 id="download-heading" className="display-lg mt-6 text-white">
              Campus starts with
              <br className="hidden sm:block" /> a{' '}
              <KeywordUnderline tone="lime" delay={0.2}>
                download.
              </KeywordUnderline>
            </h2>

            <p className="lead mx-auto mt-5 max-w-[30rem] text-white/75">
              {ready
                ? 'Download Campause on your phone and see what is happening this week.'
                : 'Campause is finishing its store review. The buttons below go live the moment the apps are published — no fake links in the meantime.'}
            </p>

            <div className="mt-9 flex justify-center">
              <StoreButtons tone="light" className="justify-center" />
            </div>

            <p className="mt-5 text-[12.5px] font-medium text-white/50">
              {ready ? 'Free for students.' : 'iOS and Android · Publishing soon'}
            </p>
          </div>
        </motion.div>
      </Container>
    </Section>
  )
}
