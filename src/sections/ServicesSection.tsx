import { Container, SectionHeading } from '../components/ui'
import { ServiceCard } from '../components/ServiceCard'
import { softwareServices, marketingServices } from '../data/services'
import { useScrollReveal } from '../animations/useScrollReveal'

export function ServicesSection() {
  const ref = useScrollReveal<HTMLDivElement>()

  return (
    <section id="services" className="bg-[var(--color-bg-dark)] py-20 sm:py-28">
      <Container>
        <SectionHeading
          dark
          eyebrow="What We Do"
          title="Technology and digital solutions built around your business."
          description="Two disciplines, one goal: giving your business the software and visibility it needs to grow."
        />

        <div ref={ref}>
          <h3 className="mb-6 text-sm font-semibold uppercase tracking-wider text-[var(--color-muted-dark)]">
            Software Development
          </h3>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {softwareServices.map((s) => (
              <ServiceCard key={s.slug} service={s} />
            ))}
          </div>
          <p className="mb-14 mt-5 text-sm text-[var(--color-muted-dark)]">
            Also included across these projects: API integrations, admin dashboards, and database management —
            handled as part of the relevant service above rather than as standalone offerings.
          </p>

          <h3 className="mb-6 text-sm font-semibold uppercase tracking-wider text-[var(--color-muted-dark)]">
            Digital Marketing
          </h3>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {marketingServices.map((s) => (
              <ServiceCard key={s.slug} service={s} />
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
