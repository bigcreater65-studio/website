import { Container, SectionHeading } from '../components/ui'
import { processSteps } from '../data/content'
import { useScrollReveal } from '../animations/useScrollReveal'

export function Process() {
  const ref = useScrollReveal<HTMLDivElement>()

  return (
    <section className="bg-[var(--color-bg-dark)] py-20 sm:py-28">
      <Container>
        <SectionHeading dark eyebrow="How We Work" title="From idea to launch." />
        <div ref={ref} className="relative grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <div className="pointer-events-none absolute left-0 right-0 top-10 hidden h-px bg-gradient-to-r from-transparent via-[var(--color-border-dark)] to-transparent lg:block" />
          {processSteps.map((step) => (
            <div
              key={step.number}
              data-reveal
              className="relative rounded-2xl border border-[var(--color-border-dark)] bg-[var(--color-card-dark)] p-6"
            >
              <span className="text-gradient text-3xl font-bold">{step.number}</span>
              <h3 className="mt-3 text-lg font-semibold text-[var(--color-ink-dark)]">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted-dark)]">{step.description}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
