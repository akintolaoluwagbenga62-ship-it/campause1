import { site, navItems } from '../../config/site'
import { Logo } from '../brand/Logo'
import { StoreButtons } from '../ui/StoreButtons'
import { Container } from './Container'

/** Computed once at module load — the build year, not a value that changes per render. */
const YEAR = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="border-t border-line bg-white">
      <Container className="py-14 sm:py-16">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-[14px] leading-relaxed text-muted">
              {site.description}
            </p>
            <StoreButtons className="mt-6" />
          </div>

          <nav aria-label="Footer">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-faint">Explore</p>
            <ul className="mt-4 space-y-2.5">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-[14px] font-semibold text-muted transition-colors hover:text-primary"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-faint">Reach us</p>
            <ul className="mt-4 space-y-2.5 text-[14px] font-semibold text-muted">
              <li>
                <a href={`mailto:${site.email}`} className="transition-colors hover:text-primary">
                  {site.email}
                </a>
              </li>
              <li className="text-muted">{site.location}</li>
            </ul>

            {site.socials.length > 0 && (
              <ul className="mt-5 flex flex-wrap gap-2">
                {site.socials.map((s) => (
                  <li key={s.href}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-full bg-surface px-3.5 py-1.5 text-[12.5px] font-bold text-muted transition-colors hover:bg-primary-soft hover:text-primary"
                    >
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 rounded-[20px] bg-cream px-5 py-4 text-[12.5px] font-medium text-faint sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {YEAR} {site.name}. All rights reserved.
          </p>
          <p>Not affiliated with the university administration.</p>
        </div>
      </Container>
    </footer>
  )
}
