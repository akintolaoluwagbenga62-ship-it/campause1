import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, CircleCheck } from 'lucide-react'
import { useState } from 'react'

import { cn } from '../../lib/cn'
import { EASE_OUT } from '../../lib/motion'
import { ScaledScreen, type AppScreen } from '../app/screens'
import { Container } from '../layout/Container'
import { KeywordUnderline } from '../ui/KeywordUnderline'
import { PhoneMockup } from '../ui/PhoneMockup'
import { StoreButtons } from '../ui/StoreButtons'

/** Native authoring size of every app screen (see `screens.tsx`). */
const SCREEN_W = 286
const SCREEN_H = 520

/** Screens available in the interactive preview switcher under the hero. */
const previews: Array<{ screen: AppScreen; label: string }> = [
  { screen: 'discover', label: 'Discover' },
  { screen: 'event', label: 'Event' },
  { screen: 'ticket', label: 'Ticket' },
]

export function Hero() {
  const reduce = useReducedMotion()
  const [activeScreen, setActiveScreen] = useState<AppScreen>('discover')

  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24">
      {/* Soft brand field — purely decorative, no hard edges anywhere. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-40 h-[720px] bg-[radial-gradient(52%_46%_at_18%_18%,rgba(70,72,212,0.12),transparent_72%),radial-gradient(42%_44%_at_86%_8%,rgba(107,56,212,0.11),transparent_72%),radial-gradient(38%_40%_at_64%_52%,rgba(255,107,74,0.07),transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="grid-lines radial-fade pointer-events-none absolute inset-x-0 top-0 -z-10 h-[640px] opacity-65"
      />

      <Container>
        <div className="grid items-center gap-16 lg:grid-cols-[1.04fr_0.96fr] lg:gap-10">
          {/* Copy */}
          <motion.div
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: EASE_OUT }}
            className="max-w-[600px]"
          >
            <span className="eyebrow">
              <span className="relative flex size-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-50" />
                <span className="relative inline-flex size-2 rounded-full bg-primary" />
              </span>
              Built for Obafemi Awolowo University
            </span>

            <h1 className="display-xl mt-6 text-ink">
              Campus life,
              <br />
              minus the{' '}
              <KeywordUnderline tone="primary" delay={0.35}>
                guesswork.
              </KeywordUnderline>
            </h1>

            <p className="lead mt-6 max-w-[33rem] text-muted">
              One place for everything happening on campus — what is on tonight, who is
              going, and your ticket at the gate. No more finding out the morning after.
            </p>

            <div className="mt-9">
              <StoreButtons />
              <p className="mt-3 text-[12.5px] font-medium text-faint">
                Free for students. iOS and Android.
              </p>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-line pt-7">
              <p className="flex items-center gap-2 text-[13px] font-semibold text-muted">
                <span
                  className="grid size-5 place-items-center rounded-full bg-lime"
                  aria-hidden="true"
                >
                  <CircleCheck className="size-3.5 text-ink" strokeWidth={2.6} />
                </span>
                Free for students
              </p>
              <span className="hidden h-4 w-px bg-line sm:block" aria-hidden="true" />
              <p className="text-[13px] font-semibold text-muted">
                Built by students, for students
              </p>
            </div>
          </motion.div>

          {/* Interactive phone preview */}
          <motion.div
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 34, rotate: -1.5 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{ duration: 0.9, delay: 0.12, ease: EASE_OUT }}
            className="relative mx-auto w-full max-w-[330px] sm:max-w-[352px]"
          >
            {/* Glow behind the device */}
            <div
              aria-hidden="true"
              className="absolute left-1/2 top-1/2 -z-10 size-[115%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(70,72,212,0.20),rgba(107,56,212,0.10)_45%,transparent_70%)] blur-2xl"
            />

            <PhoneMockup float label={`Illustration of the Campause ${activeScreen} screen`}>
              <div className="relative aspect-[286/520] w-full overflow-hidden bg-white">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={activeScreen}
                    initial={reduce ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.985 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={reduce ? { opacity: 0 } : { opacity: 0, y: -10, scale: 0.985 }}
                    transition={{ duration: 0.24, ease: EASE_OUT }}
                    className="h-full w-full"
                  >
                    <ScaledScreen
                      screen={activeScreen}
                      width={SCREEN_W}
                      height={SCREEN_H}
                      className="h-full"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
            </PhoneMockup>

            {/* Interactive preview switcher */}
            <div className="mt-7 flex justify-center">
              <div
                role="group"
                aria-label="Preview app screens"
                className="relative flex items-center gap-1 rounded-full bg-white/85 p-1 shadow-soft ring-1 ring-line backdrop-blur"
              >
                {previews.map((p) => {
                  const active = activeScreen === p.screen
                  return (
                    <button
                      key={p.screen}
                      type="button"
                      onClick={() => setActiveScreen(p.screen)}
                      aria-pressed={active}
                      className={cn(
                        'relative cursor-pointer rounded-full px-4 py-1.5 text-[12px] font-bold transition-colors',
                        active ? 'text-white' : 'text-muted hover:text-ink',
                      )}
                    >
                      {active && (
                        <motion.span
                          layoutId="hero-preview-pill"
                          transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                          className="absolute inset-0 rounded-full bg-ink shadow-sm"
                          aria-hidden="true"
                        />
                      )}
                      <span className="relative z-10">{p.label}</span>
                    </button>
                  )
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </Container>

      {/* Scroll hint */}
      <div className="mt-14 flex justify-center sm:mt-16">
        <a
          href="#why"
          className="group inline-flex items-center gap-2 rounded-full px-4 py-2 text-[12px] font-bold uppercase tracking-[0.14em] text-faint transition-colors hover:text-primary"
        >
          Why Campause
          <ArrowRight
            aria-hidden="true"
            className="size-3.5 rotate-90 transition-transform group-hover:translate-y-0.5"
          />
        </a>
      </div>
    </section>
  )
}
