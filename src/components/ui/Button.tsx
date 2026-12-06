import { motion } from 'framer-motion'
import type { ComponentPropsWithoutRef, ElementType, ReactNode } from 'react'
import { cn } from '../../lib/cn'

type Variant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'text'
type Size = 'sm' | 'md' | 'lg'

type CommonProps = {
  variant?: Variant
  size?: Size
  iconLeft?: ReactNode
  iconRight?: ReactNode
  fullWidth?: boolean
  className?: string
  children?: ReactNode
}

type ButtonAsButton = CommonProps &
  Omit<ComponentPropsWithoutRef<'button'>, keyof CommonProps> & { as?: 'button' }

type ButtonAsLink = CommonProps &
  Omit<ComponentPropsWithoutRef<'a'>, keyof CommonProps> & { as: 'a'; href: string }

type ButtonProps = ButtonAsButton | ButtonAsLink

const base =
  'group/btn relative inline-flex select-none items-center justify-center gap-2 ' +
  'font-bold tracking-[-0.015em] whitespace-nowrap rounded-full ' +
  'transition-[transform,box-shadow,background-color,border-color,color] duration-200 ease-out ' +
  'disabled:pointer-events-none disabled:opacity-40 aria-disabled:pointer-events-none aria-disabled:opacity-40'

const sizes: Record<Size, string> = {
  sm: 'h-10 px-4 text-[13.5px] gap-1.5',
  md: 'h-12 px-6 text-[14.5px]',
  lg: 'h-[54px] px-7 text-[15.5px] sm:h-[58px] sm:px-8 sm:text-[16px]',
}

const variants: Record<Variant, string> = {
  primary:
    'text-white bg-[linear-gradient(135deg,var(--color-primary)_0%,var(--color-secondary)_100%)] ' +
    'shadow-[0_1px_0_0_rgba(255,255,255,0.22)_inset,0_12px_26px_-14px_rgba(79,70,229,0.9)] ' +
    'hover:shadow-[0_1px_0_0_rgba(255,255,255,0.28)_inset,0_18px_34px_-14px_rgba(79,70,229,0.95)] ' +
    'hover:-translate-y-0.5',
  secondary:
    'bg-white text-ink shadow-[0_1px_2px_rgba(18,20,31,0.05),0_8px_20px_-14px_rgba(18,20,31,0.4)] ' +
    'ring-1 ring-line hover:ring-line-strong hover:-translate-y-0.5 hover:shadow-lift',
  outline:
    'bg-transparent text-ink ring-1 ring-ink/15 hover:ring-ink/30 hover:bg-ink/[0.03]',
  ghost: 'bg-surface text-ink hover:bg-surface-low',
  text: 'text-primary px-0 h-auto rounded-md hover:text-secondary',
}

const textSizes: Record<Size, string> = {
  sm: 'text-[13.5px]',
  md: 'text-[14.5px]',
  lg: 'text-[15.5px]',
}

const motionTags: Record<'button' | 'a', ElementType> = {
  button: motion.button,
  a: motion.a,
}

export function Button(props: ButtonProps) {
  const {
    variant = 'primary',
    size = 'md',
    iconLeft,
    iconRight,
    fullWidth,
    className,
    children,
    as = 'button',
    ...rest
  } = props as CommonProps & { as?: 'button' | 'a' } & Record<string, unknown>

  const Tag = motionTags[as]
  const isText = variant === 'text'

  return (
    <Tag
      {...rest}
      whileTap={{ scale: 0.975 }}
      transition={{ type: 'spring', stiffness: 520, damping: 30 }}
      className={cn(
        base,
        !isText && sizes[size],
        isText && cn('!h-auto !px-0 !py-0.5 !rounded-none', textSizes[size]),
        variants[variant],
        fullWidth && 'w-full',
        className,
      )}
    >
      {iconLeft && (
        <span aria-hidden="true" className="shrink-0 [&>svg]:size-[1.1em]">
          {iconLeft}
        </span>
      )}
      {children}
      {iconRight && (
        <span aria-hidden="true" className="shrink-0 [&>svg]:size-[1.1em]">
          {iconRight}
        </span>
      )}
    </Tag>
  )
}
