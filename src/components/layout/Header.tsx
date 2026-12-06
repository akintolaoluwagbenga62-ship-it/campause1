import { motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'

import { navItems, site } from '../../config/site'
import { cn } from '../../lib/cn'
import { Logo } from '../brand/Logo'
import { Button } from '../ui/Button'
import { Container } from './Container'

/**
 * A floating, pill-shaped header. It starts transparent and translucent and
 * condenses into a rounded card once you scroll, so it never draws a hard edge
 * across the page.
 */
export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 pt-3 sm:pt-5">
      <Container>
        <div
          className={cn(
            'pointer-events-auto flex items-center justify-between gap-3 rounded-[22px] px-3 py-2.5 transition-all duration-300 sm:px-4',
            scrolled || open
              ? 'bg-white/80 shadow-[0_10px_34px_-18px_rgba(18,20,31,0.35)] ring-1 ring-line/80 backdrop-blur-xl'
              : 'bg-white/0 ring-1 ring-transparent',
          )}
        >
          <a
            href="#top"
            aria-label={`${site.name} — home`}
            onClick={() => setOpen(false)}
            className="rounded-2xl px-1 py-0.5"
          >
            <Logo />
          </a>

          {/* Desktop nav */}
          <nav
            aria-label="Primary"
            className="hidden items-center gap-0.5 rounded-full bg-surface/70 p-1 md:flex"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-full px-3.5 py-2 text-[13.5px] font-semibold text-muted transition-colors duration-200 hover:bg-white hover:text-ink hover:shadow-[0_2px_8px_-4px_rgba(18,20,31,0.25)]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-2 md:flex">
            <Button size="sm" as="a" href="#download">
              Get Campause
            </Button>
          </div>

          {/* Mobile trigger */}
          <button
            type="button"
            className="grid size-10 place-items-center rounded-full bg-surface text-ink transition-colors hover:bg-surface-low md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
          </button>
        </div>

        {/* Mobile sheet */}
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="pointer-events-auto mt-2 overflow-hidden rounded-[22px] bg-white p-2 shadow-float ring-1 ring-line md:hidden"
          >
            <nav aria-label="Mobile" className="flex flex-col">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="rounded-[14px] px-4 py-3.5 text-[15px] font-semibold text-ink transition-colors hover:bg-surface"
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <Button
              fullWidth
              className="mt-1"
              as="a"
              href="#download"
              onClick={() => setOpen(false)}
            >
              Get Campause
            </Button>
          </motion.div>
        )}
      </Container>
    </header>
  )
}
