import { Seo, organizationJsonLd, breadcrumbJsonLd } from '../seo/Seo'
import { Container, SectionHeading, Button } from '../components/ui'
import { WhyChooseUs } from '../sections/WhyChooseUs'
import { Process } from '../sections/Process'
import { FinalCta } from '../sections/FinalCta'

export default function About() {
  return (
    <>
      <Seo
        title="About Me"
        description="BIGCREATER65 is a Jaipur-based freelance software developer and digital marketer helping businesses across India and internationally build custom software and stronger online visibility."
        path="/about/"
        jsonLd={[organizationJsonLd(), breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'About Me', path: '/about/' }])]}
      />

      <section className="bg-[var(--color-bg)] py-20 sm:py-28">
        <Container className="max-w-3xl">
          <SectionHeading eyebrow="About BIGCREATER65" title="An independent technology and digital growth partner, based in Jaipur." />
          <div className="space-y-5 text-base leading-relaxed text-[var(--color-muted)]">
            <p>
              BIGCREATER65 is how I work as a freelance software developer and digital marketer &mdash; built around
              a simple idea: businesses grow faster when their technology and their online presence actually work
              together.
            </p>
            <p>
              I work with small businesses, startups, retail stores, restaurants, hotels, real estate businesses,
              educational institutions, healthcare providers, and service businesses &mdash; helping them build
              custom software, modern websites, and digital products, alongside a strategic approach to digital
              marketing and social media.
            </p>
            <p>
              I&rsquo;m based in Jaipur, Rajasthan, and proud to support local businesses directly &mdash; while
              also working with clients across India and internationally, entirely remotely where needed.
            </p>
            <p>
              My approach stays consistent across every project: understand the business first, then choose the
              right technology and strategy to support it &mdash; not the other way around.
            </p>
          </div>
          <div className="mt-9">
            <Button to="/contact/" variant="primary">
              Work With Me
            </Button>
          </div>
        </Container>
      </section>

      <WhyChooseUs />
      <Process />
      <FinalCta />
    </>
  )
}
