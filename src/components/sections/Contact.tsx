import { Mail, MapPin, Send, CircleCheck } from 'lucide-react'
import { useState, type FormEvent, type ReactNode } from 'react'

import { site } from '../../config/site'
import { Container, Section } from '../layout/Container'
import { Button } from '../ui/Button'
import { KeywordUnderline } from '../ui/KeywordUnderline'

const topics = ['I organise events', 'Early access', 'Something else']

/**
 * Contact form. There is no backend, so sending builds a `mailto:` with the typed
 * values — the message goes to a real inbox rather than disappearing into a form
 * that only looks like it works.
 */
export function Contact() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [topic, setTopic] = useState(topics[0])
  const [message, setMessage] = useState('')

  const canSend = name.trim().length > 1 && message.trim().length > 4

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!canSend) return
    const subject = encodeURIComponent(`[${site.name}] ${topic} — ${name}`)
    const body = encodeURIComponent(`${message}\n\n— ${name}${email ? `\nReply to: ${email}` : ''}`)
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`
  }

  return (
    <Section id="contact" labelledBy="contact-heading" className="bg-cream">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <span className="eyebrow">Contact</span>
            <h2 id="contact-heading" className="display-lg mt-5 text-ink">
              Talk to a{' '}
              <KeywordUnderline tone="primary" delay={0.2}>
                human.
              </KeywordUnderline>
            </h2>
            <p className="lead mt-5 max-w-[26rem] text-muted">
              Running something on campus, or want early access? Send a note — a real person
              reads every message.
            </p>

            <ul className="mt-9 space-y-3">
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="group flex items-center gap-4 rounded-[22px] bg-white p-4 ring-1 ring-line/80 transition-all hover:-translate-y-0.5 hover:shadow-lift"
                >
                  <span className="grid size-11 shrink-0 place-items-center rounded-[15px] bg-primary-soft text-primary">
                    <Mail aria-hidden="true" className="size-[19px]" />
                  </span>
                  <span>
                    <span className="block text-[11px] font-bold uppercase tracking-[0.1em] text-faint">
                      Email
                    </span>
                    <span className="text-[15px] font-bold text-ink group-hover:text-primary">
                      {site.email}
                    </span>
                  </span>
                </a>
              </li>
              <li>
                <div className="flex items-center gap-4 rounded-[22px] bg-white p-4 ring-1 ring-line/80">
                  <span className="grid size-11 shrink-0 place-items-center rounded-[15px] bg-accent-soft text-accent">
                    <MapPin aria-hidden="true" className="size-[19px]" />
                  </span>
                  <span>
                    <span className="block text-[11px] font-bold uppercase tracking-[0.1em] text-faint">
                      Where we are
                    </span>
                    <span className="text-[15px] font-bold text-ink">{site.location}</span>
                  </span>
                </div>
              </li>
            </ul>
          </div>

          <form
            onSubmit={onSubmit}
            className="rounded-[32px] bg-white p-6 shadow-soft ring-1 ring-line/80 sm:p-9"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Your name" htmlFor="name">
                <input
                  id="name"
                  name="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  autoComplete="name"
                  required
                  className={inputStyles}
                  placeholder="First and last name"
                />
              </Field>
              <Field label="Email (optional)" htmlFor="email">
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                  className={inputStyles}
                  placeholder="you@example.com"
                />
              </Field>
            </div>

            <fieldset className="mt-5">
              <legend className="mb-2.5 text-[13px] font-bold text-ink">What is this about?</legend>
              <div className="flex flex-wrap gap-2">
                {topics.map((t) => (
                  <label
                    key={t}
                    className={
                      'cursor-pointer rounded-full px-4 py-2 text-[13px] font-semibold transition-all ' +
                      (topic === t
                        ? 'bg-ink text-white'
                        : 'bg-surface text-muted hover:bg-surface-low hover:text-ink')
                    }
                  >
                    <input
                      type="radio"
                      name="topic"
                      value={t}
                      checked={topic === t}
                      onChange={() => setTopic(t)}
                      className="sr-only"
                    />
                    {t}
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="mt-5">
              <Field label="Message" htmlFor="message">
                <textarea
                  id="message"
                  name="message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                  rows={5}
                  className={`${inputStyles} resize-y`}
                  placeholder="What is on your mind?"
                />
              </Field>
            </div>

            <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="flex items-center gap-2 text-[12.5px] leading-snug text-faint">
                <CircleCheck aria-hidden="true" className="size-4 shrink-0 text-primary" />
                Opens your mail app, ready to send.
              </p>
              <Button
                type="submit"
                disabled={!canSend}
                iconRight={<Send aria-hidden="true" />}
                className="shrink-0"
              >
                Send message
              </Button>
            </div>
          </form>
        </div>
      </Container>
    </Section>
  )
}

const inputStyles =
  'w-full rounded-[16px] border-0 bg-surface px-4 py-3.5 text-[14.5px] font-medium text-ink ' +
  'placeholder:font-normal placeholder:text-faint/80 transition-all ' +
  'ring-1 ring-transparent hover:ring-line ' +
  'focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/35'

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string
  htmlFor: string
  children: ReactNode
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-2 block text-[13px] font-bold text-ink">
        {label}
      </label>
      {children}
    </div>
  )
}
