import { useLayoutEffect, useRef, useState } from 'react'
import { motion } from 'motion/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { Hero3D } from '../three/Hero3D'
import { Button, Container, Eyebrow } from '../components/ui'

// Registering ScrollTrigger calls matchMedia immediately, which jsdom only has once a
// test stubs it — so registration is deferred to first actual pinned mount rather than
// run eagerly at module scope, which would break every test that imports this module
// before stubbing matchMedia. SplitText shipped free/MIT in core GSAP 3.13+ (this
// project is on 3.15.1), but registration is still guarded defensively in case an
// older/incompatible build is ever installed, falling back to a whole-element fade-up.
let pluginsRegistered = false
let splitTextAvailable = true

function ensurePluginsRegistered() {
  if (pluginsRegistered) return
  pluginsRegistered = true
  gsap.registerPlugin(ScrollTrigger)
  try {
    gsap.registerPlugin(SplitText)
  } catch {
    splitTextAvailable = false
  }
}

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const headlineRef = useRef<HTMLHeadingElement>(null)
  const scrollProgressRef = useRef(0)

  // Computed once, synchronously, before first paint — avoids a flash where the
  // pin wrapper briefly exists (or doesn't) before settling into its final state.
  const [usePin] = useState(() => {
    if (typeof window === 'undefined') return false
    const isDesktop = window.matchMedia('(min-width: 768px)').matches
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    return isDesktop && !reducedMotion
  })

  useLayoutEffect(() => {
    if (!usePin) return
    const el = sectionRef.current
    const headline = headlineRef.current
    if (!el || !headline) return

    ensurePluginsRegistered()

    let split: SplitText | null = null

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: 'top top',
          end: '+=100%',
          scrub: 1,
          pin: true,
          onUpdate: (self) => {
            scrollProgressRef.current = self.progress
          },
        },
      })

      if (splitTextAvailable) {
        split = new SplitText(headline, { type: 'chars' })
        // SplitText wraps each character in its own div; `.text-gradient`'s
        // background-clip only paints behind an element's own text, so without
        // this the gradient word's chars inherit transparent color but no
        // background of their own and render invisible. Re-apply the class
        // directly to the chars that fall inside the gradient span.
        split.chars.forEach((char) => {
          if (char.closest('.text-gradient')) {
            char.classList.add('text-gradient')
          }
        })
        tl.from(split.chars, { opacity: 0, y: 40, duration: 0.6, ease: 'expo.out', stagger: 0.015 }, 0)
      } else {
        tl.from(headline, { opacity: 0, y: 24, duration: 0.6, ease: 'power2.out' }, 0)
      }
    }, el)

    return () => {
      ctx.revert()
      split?.revert()
    }
  }, [usePin])

  const content = (
    <>
      <Eyebrow dark>Digital Innovation | Software | Growth</Eyebrow>
      <h1
        ref={headlineRef}
        className="text-6xl font-bold leading-[1.05] tracking-tight text-[var(--color-ink-dark)] sm:text-7xl lg:text-8xl"
      >
        BUILD. <span className="text-gradient">INNOVATE.</span> GROW.
      </h1>
      <p className="mt-5 max-w-xl text-lg font-medium text-[var(--color-muted-dark)] sm:text-xl">
        Software Development &amp; Digital Marketing Solutions for Businesses Ready to Grow.
      </p>
      <p className="mt-4 max-w-xl text-base text-[var(--color-muted-dark)]">
        From custom software and modern websites to strategic digital marketing, we help
        businesses transform their ideas into powerful digital solutions.
      </p>

      <div className="mt-9 flex flex-wrap items-center gap-4">
        <Button to="/contact/" variant="primary" dark hoverText="Let's Talk">
          Start Your Project
        </Button>
        <Button to="/services/" variant="secondary" dark>
          Explore Our Services
        </Button>
      </div>

      <p className="mt-10 text-sm text-[var(--color-muted-dark)]">
        Based in Jaipur, India. Working with businesses worldwide.
      </p>
    </>
  )

  return (
    <section
      ref={sectionRef}
      data-hero-pin={usePin || undefined}
      className="relative overflow-hidden bg-[var(--color-bg-dark)] pt-16 pb-24 sm:pt-24 sm:pb-32"
    >
      <div className="absolute inset-0 z-0" aria-hidden="true">
        <Hero3D scrollProgress={usePin ? scrollProgressRef : undefined} />
      </div>
      <div
        className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-b from-transparent via-transparent to-[var(--color-bg-dark)]"
        aria-hidden="true"
      />

      <Container className="relative z-10">
        {usePin ? (
          <div className="max-w-3xl">{content}</div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="max-w-3xl"
          >
            {content}
          </motion.div>
        )}
      </Container>
    </section>
  )
}
