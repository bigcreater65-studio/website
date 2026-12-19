import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { cn } from '../../lib/cn'

/**
 * Adapted from Kokonut UI's "Slide Text Button" (kokonutui.com).
 * On hover, the default label slides up and out while `hoverText`
 * slides up from below to replace it. Respects prefers-reduced-motion
 * by skipping the slide transition and only cross-fading the labels.
 */
type SlideTextButtonProps = {
  hoverText: string
  children: ReactNode
  onClick?: () => void
  href?: string
  className?: string
  type?: 'button' | 'submit'
}

export function SlideTextButton({ hoverText, children, onClick, href, className, type = 'button' }: SlideTextButtonProps) {
  const shouldReduceMotion = useReducedMotion()

  const content = (
    <span className="relative block overflow-hidden">
      <motion.span
        className="flex items-center justify-center gap-2"
        initial={false}
        whileHover={shouldReduceMotion ? { opacity: 0 } : { y: '-100%' }}
        transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
      >
        {children}
      </motion.span>
      <motion.span
        aria-hidden="true"
        className="absolute inset-0 flex items-center justify-center gap-2"
        initial={shouldReduceMotion ? { opacity: 0 } : { y: '100%' }}
        whileHover={shouldReduceMotion ? { opacity: 1 } : { y: '0%' }}
        transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
      >
        {hoverText}
      </motion.span>
    </span>
  )

  const classes = cn(
    'group relative inline-flex h-11 items-center justify-center rounded-full px-6 text-sm font-semibold transition-colors duration-200',
    className
  )

  if (href) {
    return (
      <a href={href} onClick={onClick} className={classes} data-slide-text-button="true">
        {content}
      </a>
    )
  }

  return (
    <button type={type} onClick={onClick} className={classes} data-slide-text-button="true">
      {content}
    </button>
  )
}
