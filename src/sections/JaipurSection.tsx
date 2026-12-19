import { MapPin } from 'lucide-react'
import { Container, SectionHeading, Button } from '../components/ui'
import { jaipurServices } from '../data/content'
import { Link } from 'react-router-dom'

export function JaipurSection() {
  return (
    <section className="bg-[var(--color-bg-secondary-dark)] py-20 sm:py-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading
              dark
              eyebrow="Based in Jaipur"
              title="Helping Jaipur businesses grow digitally."
              description="From local startups and retailers to restaurants, hotels, real estate businesses, educational institutions and growing companies, we help Jaipur businesses build a stronger digital presence &mdash; while also working with clients across India and internationally."
            />
            <Button dark to="/contact/" variant="primary">
              Grow Your Business With Us
            </Button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {jaipurServices.map((item) => (
              <Link
                key={item.title}
                to={item.href}
                className="flex items-start gap-3 rounded-xl border border-[var(--color-border-dark)] bg-[var(--color-card-dark)] p-5 transition-colors hover:border-[var(--color-blue-dark)]"
              >
                <MapPin className="mt-0.5 h-5 w-5 flex-shrink-0 text-[var(--color-cyan-dark)]" aria-hidden="true" />
                <span className="text-sm font-medium text-[var(--color-ink-dark)]">{item.title}</span>
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
