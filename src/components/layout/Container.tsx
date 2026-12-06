import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

/** Shared horizontal gutter so every section lines up on the same grid. */
export function Container({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <div className={cn('mx-auto w-full max-w-[1200px] px-5 sm:px-8', className)}>{children}</div>
  )
}

/** A section wrapper with consistent vertical rhythm. */
export function Section({
  id,
  children,
  className,
  labelledBy,
}: {
  id?: string
  children: ReactNode
  className?: string
  labelledBy?: string
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn('py-20 sm:py-28', className)}
    >
      {children}
    </section>
  )
}
