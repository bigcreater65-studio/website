import { Mail, Phone, MessageCircle } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Container } from '../components/ui'
import { InstagramIcon } from '../components/InstagramIcon'
import { Logo } from '../components/Logo'
import { site, footerLinks, whatsappHref } from '../data/site'
import { services } from '../data/services'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-slate-200 bg-[var(--color-bg-secondary)] pt-16 pb-8">
      <Container>
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-4">
          <div className="col-span-2">
            <p className="flex items-center gap-2.5 text-lg font-bold text-slate-900">
              <Logo />
              BIG<span className="text-gradient">CREATER65</span>
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[var(--color-muted)]">{site.description}</p>

            <ul className="mt-5 space-y-2.5">
              <li>
                <a href={site.phoneHref} className="flex items-center gap-2 text-sm text-[var(--color-muted)] hover:text-blue-600">
                  <Phone className="h-4 w-4 flex-shrink-0" aria-hidden="true" /> {site.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="flex items-center gap-2 text-sm text-[var(--color-muted)] hover:text-blue-600">
                  <Mail className="h-4 w-4 flex-shrink-0" aria-hidden="true" /> {site.email}
                </a>
              </li>
            </ul>

            <div className="mt-5 flex items-center gap-3">
              <a
                href={whatsappHref()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with BIGCREATER65 on WhatsApp"
                className="glass-border flex h-10 w-10 items-center justify-center rounded-full bg-white text-slate-700 hover:border-blue-300 hover:text-blue-600"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={site.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="BIGCREATER65 on Instagram"
                className="glass-border flex h-10 w-10 items-center justify-center rounded-full bg-white text-slate-700 hover:border-blue-300 hover:text-blue-600"
              >
                <InstagramIcon className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold text-slate-900">Explore</p>
            <ul className="mt-4 space-y-3">
              {footerLinks.explore.map((l) => (
                <li key={l.href}>
                  <Link to={l.href} className="text-sm text-[var(--color-muted)] hover:text-blue-600">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold text-slate-900">Services</p>
            <ul className="mt-4 space-y-3">
              {services.slice(0, 6).map((s) => (
                <li key={s.slug}>
                  <Link to={`/${s.slug}/`} className="text-sm text-[var(--color-muted)] hover:text-blue-600">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-slate-200 pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-[var(--color-muted)]">
            &copy; {year} BIGCREATER65. Based in Jaipur, India &mdash; serving clients across India and internationally.
          </p>
          <div className="flex gap-6">
            {footerLinks.legal.map((l) => (
              <Link key={l.href} to={l.href} className="text-xs text-[var(--color-muted)] hover:text-blue-600">
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  )
}
