import { Container, Button } from '../components/ui'

export function FinalCta() {
  return (
    <section className="relative overflow-hidden border-t border-[var(--color-border-dark)] bg-[var(--color-bg-secondary-dark)] py-20 sm:py-28">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(59,108,255,0.14)_0%,_transparent_60%)]"
        aria-hidden="true"
      />
      <Container className="relative text-center">
        <h2 className="mx-auto max-w-2xl text-3xl font-bold text-[var(--color-ink-dark)] sm:text-4xl">
          Have an idea? Let&rsquo;s build something great.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-base text-[var(--color-muted-dark)]">
          Tell us about your business goals. Let&rsquo;s explore how the right technology and digital strategy
          can help you move forward.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <Button dark to="/contact/" variant="primary">
            Start a Project
          </Button>
          <Button dark to="/contact/" variant="secondary">
            Contact Us
          </Button>
        </div>
      </Container>
    </section>
  )
}
