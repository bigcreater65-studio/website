import { Mail, MessageCircle, Phone, MapPin } from 'lucide-react'
import { Seo, organizationJsonLd, breadcrumbJsonLd } from '../seo/Seo'
import { Container, SectionHeading } from '../components/ui'
import { ContactForm } from './ContactForm'
import { InstagramIcon } from '../components/InstagramIcon'
import { site, whatsappHref } from '../data/site'

export default function Contact() {
  return (
    <>
      <Seo
        title="Contact Us"
        description="Get in touch with BIGCREATER65 to discuss a software development or digital marketing project. Based in Jaipur, serving clients across India and internationally."
        path="/contact/"
        jsonLd={[organizationJsonLd(), breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Contact Us', path: '/contact/' }])]}
      />

      <section className="bg-[var(--color-bg)] py-20 sm:py-28">
        <Container>
          <SectionHeading
            eyebrow="Get In Touch"
            title="Let's discuss your next project."
            description="Tell us about your business goals and requirements — let's explore how the right software and digital marketing solutions can help your business grow."
          />

          <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
            <div className="space-y-4">
              <ContactInfoCard icon={Phone} label="Phone" value={site.phone} href={site.phoneHref} />
              <ContactInfoCard icon={MessageCircle} label="WhatsApp" value={site.phone} href={whatsappHref()} />
              <ContactInfoCard icon={Mail} label="Email" value={site.email} href={`mailto:${site.email}`} />
              <ContactInfoCard icon={InstagramIcon} label="Instagram" value={site.instagramHandle} href={site.social.instagram} />
              <ContactInfoCard icon={MapPin} label="Location" value={`${site.location.city}, ${site.location.state}, ${site.location.country}`} />
            </div>

            <ContactForm />
          </div>
        </Container>
      </section>
    </>
  )
}

function ContactInfoCard({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: typeof Mail | typeof InstagramIcon
  label: string
  value: string
  href?: string
}) {
  const content = (
    <div className="glass-border flex items-center gap-4 rounded-xl bg-[var(--color-card)] p-5">
      <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-blue-50">
        <Icon className="h-4 w-4 text-blue-600" aria-hidden="true" />
      </div>
      <div>
        <p className="text-xs text-[var(--color-muted)]">{label}</p>
        <p className="text-sm font-medium text-slate-900">{value}</p>
      </div>
    </div>
  )

  if (!href) return content
  const isExternal = href.startsWith('http')
  return (
    <a href={href} target={isExternal ? '_blank' : undefined} rel={isExternal ? 'noopener noreferrer' : undefined}>
      {content}
    </a>
  )
}
