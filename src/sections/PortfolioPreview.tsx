import { Container, SectionHeading, Button } from '../components/ui'
import { ProjectCard } from '../components/ProjectCard'
import { projects } from '../data/projects'
import { useScrollReveal } from '../animations/useScrollReveal'

export function PortfolioPreview() {
  const ref = useScrollReveal<HTMLDivElement>()

  return (
    <section className="bg-[var(--color-bg-dark)] py-20 sm:py-28">
      <Container>
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            dark
            eyebrow="Our Work"
            title="Our Work. Your Next Possibility."
            description="Explore interactive demonstrations of the digital experiences and business solutions we can build for your company."
          />
          <Button dark to="/portfolio/" variant="secondary" className="mb-12">
            View Full Portfolio
          </Button>
        </div>

        <div ref={ref} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.slice(0, 3).map((p) => (
            <div key={p.slug} data-reveal>
              <ProjectCard project={p} />
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
