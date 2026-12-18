import type { ReactNode, PointerEvent as ReactPointerEvent } from 'react'
import { motion, useMotionTemplate, useMotionValue, useReducedMotion } from 'motion/react'
import { cn } from '../../lib/cn'

/**
 * Adapted from Kokonut UI's "Mouse Effect Card" (kokonutui.com).
 * Tracks the pointer position with motion values and renders a radial
 * highlight that follows the cursor. When prefers-reduced-motion is set,
 * the mousemove listener is never attached and the card renders static.
 */
type MouseEffectCardProps = {
  children: ReactNode
  className?: string
}

export function MouseEffectCard({ children, className }: MouseEffectCardProps) {
  const shouldReduceMotion = useReducedMotion()
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const background = useMotionTemplate`radial-gradient(240px circle at ${mouseX}px ${mouseY}px, rgba(59, 108, 255, 0.18), transparent 70%)`

  function handlePointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    if (shouldReduceMotion) return
    const bounds = event.currentTarget.getBoundingClientRect()
    mouseX.set(event.clientX - bounds.left)
    mouseY.set(event.clientY - bounds.top)
  }

  return (
    <div
      data-kokonut-card
      className={cn('group relative overflow-hidden rounded-2xl', className)}
      onPointerMove={shouldReduceMotion ? undefined : handlePointerMove}
    >
      {!shouldReduceMotion && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ background }}
        />
      )}
      <div className="relative">{children}</div>
    </div>
  )
}
