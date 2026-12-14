import { Seo } from '../seo/Seo'
import { Container } from '../components/ui'
import { site } from '../data/site'

export default function Terms() {
  return (
    <>
      <Seo
        title="Terms and Conditions"
        description="Terms and Conditions for using the BIGCREATER65 website and inquiring about our services."
        path="/terms-and-conditions/"
      />
      <section className="bg-[var(--color-bg)] py-20 sm:py-28">
        <Container className="max-w-3xl">
          <h1 className="text-3xl font-bold text-slate-900">Terms and Conditions</h1>
          <p className="mt-2 text-sm text-[var(--color-muted)]">Last updated: December 2026</p>

          <div className="prose-sm mt-8 space-y-6 text-sm leading-relaxed text-[var(--color-muted)]">
            <p>
              These Terms and Conditions govern your use of the {site.name} website. By using this website, you
              agree to these terms.
            </p>

            <h2 className="text-lg font-semibold text-slate-900">Use of This Website</h2>
            <p>
              This website is provided for informational purposes to describe our software development and digital
              marketing services. Content, including the portfolio section, may include clearly-labeled
              demonstration concepts rather than completed client projects.
            </p>

            <h2 className="text-lg font-semibold text-slate-900">No Guaranteed Results</h2>
            <p>
              Any discussion of software features, timelines, marketing outcomes, or search engine performance on
              this website is for general informational purposes. We do not guarantee specific search engine
              rankings, traffic, or business outcomes.
            </p>

            <h2 className="text-lg font-semibold text-slate-900">Service Engagements</h2>
            <p>
              Specific terms for any software development, design, or marketing engagement (including scope,
              pricing, timelines, and deliverables) will be agreed separately in writing between {site.name} and the
              client before work begins.
            </p>

            <h2 className="text-lg font-semibold text-slate-900">Intellectual Property</h2>
            <p>
              Content on this website, including text, design, and branding, is the property of {site.name} unless
              otherwise noted, and may not be reproduced without permission.
            </p>

            <h2 className="text-lg font-semibold text-slate-900">Limitation of Liability</h2>
            <p>
              {site.name} is not liable for any indirect or consequential loss arising from the use of this website
              or reliance on its content.
            </p>

            <h2 className="text-lg font-semibold text-slate-900">Changes to These Terms</h2>
            <p>We may update these Terms and Conditions from time to time. Changes will be posted on this page.</p>

            <h2 className="text-lg font-semibold text-slate-900">Contact</h2>
            <p>If you have questions about these Terms, please contact us at {site.email}.</p>
          </div>
        </Container>
      </section>
    </>
  )
}
