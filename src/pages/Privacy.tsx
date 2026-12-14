import { Seo } from '../seo/Seo'
import { Container } from '../components/ui'
import { site } from '../data/site'

export default function Privacy() {
  return (
    <>
      <Seo
        title="Privacy Policy"
        description="Privacy Policy for BIGCREATER65 — how we collect, use, and protect information submitted through our website."
        path="/privacy-policy/"
      />
      <section className="bg-[var(--color-bg)] py-20 sm:py-28">
        <Container className="max-w-3xl">
          <h1 className="text-3xl font-bold text-slate-900">Privacy Policy</h1>
          <p className="mt-2 text-sm text-[var(--color-muted)]">Last updated: December 2026</p>

          <div className="prose-sm mt-8 space-y-6 text-sm leading-relaxed text-[var(--color-muted)]">
            <p>
              This Privacy Policy explains how {site.name} (&ldquo;we&rdquo;, &ldquo;us&rdquo;) collects, uses, and
              protects information when you visit this website or submit an inquiry through our contact form.
            </p>

            <h2 className="text-lg font-semibold text-slate-900">Information We Collect</h2>
            <p>
              When you submit our project inquiry form, we collect the information you provide directly, such as
              your name, business name, email address, phone number, location, service interest, budget range, and
              project description. We do not collect financial or payment information through this website.
            </p>

            <h2 className="text-lg font-semibold text-slate-900">How We Use Your Information</h2>
            <p>
              Information submitted through our contact form is used solely to respond to your inquiry and discuss
              your project. We do not sell or rent your information to third parties.
            </p>

            <h2 className="text-lg font-semibold text-slate-900">Third-Party Services</h2>
            <p>
              Our contact form may be processed through a third-party form service (such as Formspree) when
              configured. Please refer to that provider&rsquo;s own privacy policy for how they handle submitted data.
            </p>

            <h2 className="text-lg font-semibold text-slate-900">Cookies and Analytics</h2>
            <p>
              This website may use standard analytics tools (such as Google Analytics) to understand aggregate
              visitor behavior, once configured. These tools may use cookies in line with their own privacy
              policies.
            </p>

            <h2 className="text-lg font-semibold text-slate-900">Your Rights</h2>
            <p>
              You may request that we delete any information you&rsquo;ve submitted to us by contacting us at{' '}
              {site.email}.
            </p>

            <h2 className="text-lg font-semibold text-slate-900">Changes to This Policy</h2>
            <p>We may update this Privacy Policy from time to time. Changes will be posted on this page.</p>

            <h2 className="text-lg font-semibold text-slate-900">Contact</h2>
            <p>If you have questions about this Privacy Policy, please contact us at {site.email}.</p>
          </div>
        </Container>
      </section>
    </>
  )
}
