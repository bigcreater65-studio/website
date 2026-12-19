import { Container, SectionHeading } from '../components/ui'
import { industries } from '../data/content'
import { iconMap } from '../components/iconMap'
import { useScrollReveal } from '../animations/useScrollReveal'

export function IndustriesSection() {
  const ref = useScrollReveal<HTMLDivElement>()

  return (
    <section className="bg-[var(--color-bg-secondary-dark)] py-20 sm:py-28">
      <Container>
        <SectionHeading
          dark
          eyebrow="Industries"
          title="We help businesses across industries."
          description="Solutions we design and build for these industries — shaped around each one's real workflow, not a one-size-fits-all package."
        />
        <div ref={ref} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {industries.map((ind) => {
            const Icon = iconMap[ind.icon]
            return (
              <div
                key={ind.title}
                data-reveal
                className="rounded-2xl border border-[var(--color-border-dark)] bg-[var(--color-card-dark)] p-6"
              >
                {Icon && <Icon className="h-6 w-6 text-[var(--color-cyan-dark)]" aria-hidden="true" />}
                <h3 className="mt-4 text-base font-semibold text-[var(--color-ink-dark)]">{ind.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted-dark)]">{ind.description}</p>
              </div>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
