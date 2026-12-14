import { motion } from 'motion/react'
import { Hero3D } from '../three/Hero3D'
import { Button, Container, Eyebrow } from '../components/ui'

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-50/70 via-white to-white pt-16 pb-24 sm:pt-24 sm:pb-32">
      <div className="absolute inset-0 z-0" aria-hidden="true">
        <Hero3D />
      </div>
      <div
        className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-b from-transparent via-transparent to-[var(--color-bg)]"
        aria-hidden="true"
      />

      <Container className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="max-w-3xl"
        >
          <Eyebrow>Digital Innovation | Software | Growth</Eyebrow>
          <h1 className="text-4xl font-bold leading-[1.1] text-slate-900 sm:text-5xl lg:text-6xl">
            BUILD. <span className="text-gradient">INNOVATE.</span> GROW.
          </h1>
          <p className="mt-5 max-w-xl text-lg font-medium text-slate-800 sm:text-xl">
            Software Development &amp; Digital Marketing Solutions for Businesses Ready to Grow.
          </p>
          <p className="mt-4 max-w-xl text-base text-[var(--color-muted)]">
            From custom software and modern websites to strategic digital marketing, we help
            businesses transform their ideas into powerful digital solutions.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Button to="/contact/" variant="primary">
              Start Your Project
            </Button>
            <Button to="/services/" variant="secondary">
              Explore Our Services
            </Button>
          </div>

          <p className="mt-10 text-sm text-[var(--color-muted)]">
            Based in Jaipur, India. Working with businesses worldwide.
          </p>
        </motion.div>
      </Container>
    </section>
  )
}
