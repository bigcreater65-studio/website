import { useParams, Link } from 'react-router-dom'
import { CheckCircle2 } from 'lucide-react'
import { Seo, organizationJsonLd, breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from '../seo/Seo'
import { Container, SectionHeading, Button, Badge } from '../components/ui'
import { ServiceCard } from '../components/ServiceCard'
import { Breadcrumbs } from '../components/Breadcrumbs'
import { getServiceBySlug, services } from '../data/services'
import { FaqSection } from '../sections/FaqSection'
import { FinalCta } from '../sections/FinalCta'
import { assetUrl } from '../utils/assetUrl'
import NotFound from './NotFound'

export default function ServiceDetail() {
  const { slug } = useParams()
  const service = slug ? getServiceBySlug(slug) : undefined

  if (!service) return <NotFound />

  const related = services.filter((s) => service.related.includes(s.slug))

  return (
    <>
      <Seo
        title={service.title}
        description={service.metaDescription}
        path={`/${service.slug}/`}
        jsonLd={[
          organizationJsonLd(),
          serviceJsonLd(service),
          faqJsonLd(service.faqs),
          breadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Services', path: '/services/' },
            { name: service.title, path: `/${service.slug}/` },
          ]),
        ]}
      />

      <section className="bg-[var(--color-bg)] py-20 sm:pt-28 sm:pb-20">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Breadcrumbs
                light
                items={[
                  { name: 'Home', path: '/' },
                  { name: 'Services', path: '/services/' },
                  { name: service.title, path: `/${service.slug}/` },
                ]}
              />
              <Badge>{service.category}</Badge>
              <h1 className="mt-4 text-3xl font-bold leading-tight text-slate-900 sm:text-4xl">{service.heroHeadline}</h1>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-[var(--color-muted)]">
                {service.intro.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <div className="mt-8">
                <Button to="/contact/" variant="primary">
                  Start Your {service.title} Project
                </Button>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="glass-border overflow-hidden rounded-2xl bg-slate-50 shadow-lg shadow-slate-900/5">
                <img
                  src={assetUrl(service.image)}
                  alt={service.title}
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="section-light py-16 sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-xl font-bold text-[#0b1324]">Business Problems We Address</h2>
            <ul className="mt-5 space-y-4">
              {service.problems.map((p) => (
                <li key={p} className="flex gap-3 text-sm leading-relaxed text-slate-600">
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-blue-600" />
                  {p}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-xl font-bold text-[#0b1324]">How We Solve It</h2>
            <ul className="mt-5 space-y-4">
              {service.solutions.map((s) => (
                <li key={s} className="flex gap-3 text-sm leading-relaxed text-slate-600">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-blue-600" aria-hidden="true" />
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section className="bg-[var(--color-bg)] py-16 sm:py-20">
        <Container>
          <SectionHeading eyebrow="Benefits" title="Why this matters for your business." />
          <div className="grid gap-5 sm:grid-cols-3">
            {service.benefits.map((b) => (
              <div key={b} className="glass-border rounded-2xl bg-[var(--color-card)] p-6 text-sm leading-relaxed text-[var(--color-muted)]">
                {b}
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-[var(--color-bg-secondary)] py-16 sm:py-20">
        <Container>
          <SectionHeading eyebrow="Our Approach" title={`Delivering ${service.title.toLowerCase()}, step by step.`} />
          <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {service.approach.map((step, i) => (
              <li key={step} className="glass-border rounded-xl bg-[var(--color-card)] p-5">
                <span className="text-gradient text-xl font-bold">{String(i + 1).padStart(2, '0')}</span>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">{step}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <FaqSection faqs={service.faqs} eyebrow="FAQ" title={`Questions about ${service.title}`} />

      {related.length > 0 && (
        <section className="bg-[var(--color-bg)] pb-16 sm:pb-20">
          <Container>
            <SectionHeading eyebrow="Related" title="Related Services" />
            <div className="grid gap-5 sm:grid-cols-3">
              {related.map((s) => (
                <ServiceCard key={s.slug} service={s} />
              ))}
            </div>
            <p className="mt-6 text-sm text-[var(--color-muted)]">
              Or see <Link to="/services/" className="font-medium text-blue-600 hover:underline">all services</Link>.
            </p>
          </Container>
        </section>
      )}

      <FinalCta />
    </>
  )
}
