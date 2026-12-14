import { Rocket, Target, Settings2 } from 'lucide-react'
import { Container, SectionHeading } from '../components/ui'
import { useScrollReveal } from '../animations/useScrollReveal'

const points = [
  {
    icon: Rocket,
    title: 'Smart Technology',
    description: 'Modern, well-chosen tools and architecture that keep your systems fast, secure, and built to last.',
  },
  {
    icon: Target,
    title: 'Strategic Digital Growth',
    description: 'Marketing built around clear goals and sequencing, not random posting or guesswork.',
  },
  {
    icon: Settings2,
    title: 'Customized Business Solutions',
    description: 'Software and design shaped around how your business actually operates, not a generic template.',
  },
]

export function ValueProp() {
  const ref = useScrollReveal<HTMLDivElement>()

  return (
    <section className="bg-[var(--color-bg)] py-20 sm:py-28">
      <Container>
        <SectionHeading title="Your business deserves more than just a digital presence." />
        <p className="-mt-8 mb-12 max-w-2xl text-base text-[var(--color-muted)]">
          A website or a social account alone isn&rsquo;t a growth strategy. The right software and the right
          marketing approach can improve how your business operates, how customers find you, and how reliably
          you grow.
        </p>
        <div ref={ref} className="grid gap-6 sm:grid-cols-3">
          {points.map((p) => (
            <div key={p.title} data-reveal className="glass-border rounded-2xl bg-[var(--color-card)] p-7">
              <p.icon className="h-7 w-7 text-blue-600" aria-hidden="true" />
              <h3 className="mt-5 text-lg font-semibold text-slate-900">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">{p.description}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
