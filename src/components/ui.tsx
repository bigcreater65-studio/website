import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { cn } from '../lib/cn'
import { SlideTextButton } from './kokonut/SlideTextButton'

export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-7xl px-5 sm:px-8 ${className}`}>{children}</div>
}

export function Eyebrow({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  if (dark) {
    return (
      <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-[var(--color-cyan-dark)] uppercase">
        {children}
      </p>
    )
  }
  return (
    <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-blue-600 uppercase">
      {children}
    </p>
  )
}

type ButtonProps = {
  children: ReactNode
  href?: string
  to?: string
  variant?: 'primary' | 'secondary' | 'ghost'
  className?: string
  onClick?: () => void
  type?: 'button' | 'submit'
  dark?: boolean
  hoverText?: string
}

const buttonStyles = {
  primary:
    'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-lg shadow-blue-600/20 hover:shadow-blue-500/30 hover:-translate-y-0.5',
  secondary:
    'border border-slate-300 bg-white text-slate-900 shadow-xs hover:border-blue-400 hover:bg-slate-50 hover:-translate-y-0.5',
  ghost: 'text-slate-700 hover:text-slate-950',
}

const buttonStylesDark = {
  primary:
    'bg-gradient-to-r from-[var(--color-blue-dark)] to-[var(--color-cyan-dark)] text-[var(--color-ink-dark)] shadow-lg shadow-[var(--color-blue-dark)]/20 hover:shadow-[var(--color-cyan-dark)]/30 hover:-translate-y-0.5',
  secondary:
    'border border-[var(--color-border-dark)] bg-[var(--color-card-dark)] text-[var(--color-ink-dark)] shadow-xs hover:border-[var(--color-blue-dark)] hover:bg-[var(--color-bg-secondary-dark)] hover:-translate-y-0.5',
  ghost: 'text-[var(--color-muted-dark)] hover:text-[var(--color-ink-dark)]',
}

export function Button({
  children,
  href,
  to,
  variant = 'primary',
  className = '',
  onClick,
  type = 'button',
  dark = false,
  hoverText,
}: ButtonProps) {
  if (dark) {
    if (variant === 'primary') {
      return (
        <SlideTextButton
          hoverText={hoverText ?? (typeof children === 'string' ? children : 'Learn more')}
          onClick={onClick}
          href={href ?? to}
          type={type}
          className={cn(buttonStylesDark.primary, className)}
        >
          {children}
        </SlideTextButton>
      )
    }

    const darkClasses = cn(
      'inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-200',
      buttonStylesDark[variant],
      className
    )
    if (to) {
      return (
        <Link to={to} className={darkClasses}>
          {children}
        </Link>
      )
    }
    if (href) {
      const isExternal = href.startsWith('http')
      return (
        <a href={href} className={darkClasses} target={isExternal ? '_blank' : undefined} rel={isExternal ? 'noopener noreferrer' : undefined}>
          {children}
        </a>
      )
    }
    return (
      <button type={type} onClick={onClick} className={darkClasses}>
        {children}
      </button>
    )
  }

  const classes = `inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-200 ${buttonStyles[variant]} ${className}`
  if (to) {
    return (
      <Link to={to} className={classes}>
        {children}
      </Link>
    )
  }
  if (href) {
    const isExternal = href.startsWith('http')
    return (
      <a href={href} className={classes} target={isExternal ? '_blank' : undefined} rel={isExternal ? 'noopener noreferrer' : undefined}>
        {children}
      </a>
    )
  }
  return (
    <button type={type} onClick={onClick} className={classes}>
      {children}
    </button>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  dark = false,
}: {
  eyebrow?: string
  title: string
  description?: string
  light?: boolean
  align?: 'left' | 'center'
  dark?: boolean
}) {
  if (dark) {
    return (
      <div className={`${align === 'center' ? 'text-center mx-auto max-w-2xl' : 'max-w-2xl'} mb-12`}>
        {eyebrow && <Eyebrow dark>{eyebrow}</Eyebrow>}
        <h2 className="text-3xl sm:text-4xl font-bold text-[var(--color-ink-dark)]">{title}</h2>
        {description && (
          <p className="mt-4 text-base sm:text-lg text-[var(--color-muted-dark)]">{description}</p>
        )}
      </div>
    )
  }
  return (
    <div className={`${align === 'center' ? 'text-center mx-auto max-w-2xl' : 'max-w-2xl'} mb-12`}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">{title}</h2>
      {description && (
        <p className="mt-4 text-base sm:text-lg text-[var(--color-muted)]">{description}</p>
      )}
    </div>
  )
}

export function Card({ children, className = '', dark = false }: { children: ReactNode; className?: string; dark?: boolean }) {
  if (dark) {
    return (
      <div
        className={`rounded-2xl border border-[var(--color-border-dark)] bg-[var(--color-card-dark)] p-6 transition-transform duration-300 hover:-translate-y-1 ${className}`}
      >
        {children}
      </div>
    )
  }
  return (
    <div className={`glass-border rounded-2xl bg-[var(--color-card)] p-6 transition-transform duration-300 hover:-translate-y-1 ${className}`}>
      {children}
    </div>
  )
}

export function Badge({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  if (dark) {
    return (
      <span className="inline-flex items-center rounded-full border border-[var(--color-border-dark)] bg-[var(--color-bg-secondary-dark)] px-3 py-1 text-xs font-semibold text-[var(--color-cyan-dark)]">
        {children}
      </span>
    )
  }
  return (
    <span className="inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
      {children}
    </span>
  )
}
