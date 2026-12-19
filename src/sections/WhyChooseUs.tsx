import { CheckCircle2 } from 'lucide-react'
import { Container, SectionHeading } from '../components/ui'
import { whyChooseUs } from '../data/content'
import { useScrollReveal } from '../animations/useScrollReveal'

export function WhyChooseUs() {
  const ref = useScrollReveal<HTMLDivElement>()

  return (
    <section className="bg-[var(--color-bg-dark)] py-20 sm:py-28">
      <Container>
        <SectionHeading dark title="One digital partner. Multiple growth solutions." />
        <div ref={ref} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {whyChooseUs.map((item) => (
            <div
              key={item.title}
              data-reveal
              className="flex gap-4 rounded-2xl border border-[var(--color-border-dark)] bg-[var(--color-card-dark)] p-6"
            >
              <CheckCircle2 className="h-6 w-6 flex-shrink-0 text-[var(--color-cyan-dark)]" aria-hidden="true" />
              <div>
                <h3 className="font-semibold text-[var(--color-ink-dark)]">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-muted-dark)]">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
