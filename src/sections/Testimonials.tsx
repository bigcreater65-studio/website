import { Container, SectionHeading } from '../components/ui'

export type Testimonial = {
  quote: string
  name: string
  role: string
  company?: string
}

/**
 * Ready-to-use testimonials section. Not rendered anywhere yet — no fake
 * reviews, names, or ratings have been invented. Once real client
 * testimonials are available, pass them in and add <Testimonials /> back
 * into Home.tsx (and the homepage FAQ/JSON-LD can reference it then).
 */
export function Testimonials({ testimonials }: { testimonials: Testimonial[] }) {
  if (testimonials.length === 0) return null

  return (
    <section className="bg-[var(--color-bg-secondary)] py-20 sm:py-28">
      <Container>
        <SectionHeading eyebrow="Client Voices" title="What clients say about working with us." />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t) => (
            <blockquote key={t.name} className="glass-border rounded-2xl bg-[var(--color-card)] p-6">
              <p className="text-sm leading-relaxed text-slate-700">&ldquo;{t.quote}&rdquo;</p>
              <footer className="mt-4 text-sm text-[var(--color-muted)]">
                <span className="font-semibold text-slate-900">{t.name}</span>
                {t.company ? `, ${t.role} at ${t.company}` : `, ${t.role}`}
              </footer>
            </blockquote>
          ))}
        </div>
      </Container>
    </section>
  )
}
