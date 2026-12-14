import { Link } from 'react-router-dom'
import { Seo, organizationJsonLd, breadcrumbJsonLd, faqJsonLd } from '../seo/Seo'
import { Container, SectionHeading, Button } from '../components/ui'
import { Breadcrumbs } from '../components/Breadcrumbs'
import { FaqSection } from '../sections/FaqSection'
import { FinalCta } from '../sections/FinalCta'

const faqs = [
  { q: 'Do you work with small businesses in Jaipur?', a: 'Yes — small and growing businesses across Jaipur are a core part of who we work with, alongside startups, retailers, restaurants, hotels, real estate businesses, and educational institutions.' },
  { q: 'Can you build a website for a local Jaipur business?', a: 'Yes, website development for local Jaipur businesses is one of our primary services, built with local search visibility in mind.' },
  { q: 'Do you offer digital marketing specifically for Jaipur businesses?', a: 'Yes, we offer digital marketing, SEO, and social media marketing strategies tailored to businesses targeting Jaipur and Rajasthan audiences.' },
  { q: 'Do I need to meet in person, or can we work remotely?', a: 'Both are possible — we work with Jaipur businesses in person where helpful, and fully remotely for clients across India and internationally.' },
]

const industries = [
  'Local startups and entrepreneurs',
  'Retail stores and shops',
  'Restaurants and cafes',
  'Hotels and hospitality businesses',
  'Real estate businesses',
  'Educational institutions and coaching centers',
  'Healthcare providers and clinics',
  'Service providers and agencies',
]

export default function JaipurLanding() {
  return (
    <>
      <Seo
        title="Website Development &amp; Digital Marketing Company in Jaipur"
        description="BIGCREATER65 is a website development and digital marketing company in Jaipur, Rajasthan, helping local businesses build modern websites, custom software, and digital marketing strategies."
        path="/website-development-company-jaipur/"
        jsonLd={[
          organizationJsonLd(),
          faqJsonLd(faqs),
          breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Jaipur', path: '/website-development-company-jaipur/' }]),
        ]}
      />

      <section className="bg-[var(--color-bg)] py-20 sm:py-28">
        <Container className="max-w-3xl">
          <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'Jaipur', path: '/website-development-company-jaipur/' }]} />
          <SectionHeading
            eyebrow="Jaipur, Rajasthan"
            title="Website Development & Digital Marketing Company in Jaipur"
            description="A software development and digital marketing partner based right here in Jaipur — helping local businesses build modern websites, custom software, and a stronger online presence, while also serving clients across Rajasthan, India, and internationally."
          />
          <Button to="/contact/" variant="primary">
            Grow Your Jaipur Business
          </Button>
        </Container>
      </section>

      <section className="section-light py-16 sm:py-20">
        <Container>
          <h2 className="text-xl font-bold text-[#0b1324]">Jaipur businesses we work with</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {industries.map((i) => (
              <div key={i} className="rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-600">
                {i}
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-[var(--color-bg)] py-16 sm:py-20">
        <Container>
          <h2 className="mb-6 text-xl font-bold text-slate-900">Our Jaipur services</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <Link to="/website-development/" className="glass-border rounded-xl bg-[var(--color-card)] p-5 text-sm font-medium text-slate-900 hover:border-blue-400">
              Website Development in Jaipur
            </Link>
            <Link to="/custom-software-development/" className="glass-border rounded-xl bg-[var(--color-card)] p-5 text-sm font-medium text-slate-900 hover:border-blue-400">
              Software Development in Jaipur
            </Link>
            <Link to="/digital-marketing/" className="glass-border rounded-xl bg-[var(--color-card)] p-5 text-sm font-medium text-slate-900 hover:border-blue-400">
              Digital Marketing in Jaipur
            </Link>
            <Link to="/social-media-marketing/" className="glass-border rounded-xl bg-[var(--color-card)] p-5 text-sm font-medium text-slate-900 hover:border-blue-400">
              Social Media Marketing in Jaipur
            </Link>
          </div>
          <p className="mt-8 text-sm text-[var(--color-muted)]">
            Based outside Jaipur? We also work with businesses across India and internationally &mdash; see our{' '}
            <Link to="/contact/" className="font-medium text-blue-600 hover:underline">contact page</Link> to get started.
          </p>
        </Container>
      </section>

      <FaqSection faqs={faqs} eyebrow="Jaipur FAQ" title="Common questions from Jaipur businesses" />
      <FinalCta />
    </>
  )
}
