import { Mail, Phone, MessageCircle } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { Container } from '../components/ui'
import { InstagramIcon } from '../components/InstagramIcon'
import { Logo } from '../components/Logo'
import { site, footerLinks, whatsappHref } from '../data/site'
import { services } from '../data/services'
import { cn } from '../lib/cn'

export function Footer() {
  const isHome = useLocation().pathname === '/'
  const year = new Date().getFullYear()

  return (
    <footer
      className={cn(
        'border-t pt-16 pb-8',
        isHome ? 'border-[var(--color-border-dark)] bg-[var(--color-bg-secondary-dark)]' : 'border-slate-200 bg-[var(--color-bg-secondary)]'
      )}
    >
      <Container>
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-4">
          <div className="col-span-2">
            <p className={cn('flex items-center gap-2.5 text-lg font-bold', isHome ? 'text-[var(--color-ink-dark)]' : 'text-slate-900')}>
              <Logo />
              BIG<span className="text-gradient">CREATER65</span>
            </p>
            <p className={cn('mt-4 max-w-sm text-sm leading-relaxed', isHome ? 'text-[var(--color-muted-dark)]' : 'text-[var(--color-muted)]')}>
              {site.description}
            </p>

            <ul className="mt-5 space-y-2.5">
              <li>
                <a
                  href={site.phoneHref}
                  className={cn(
                    'flex items-center gap-2 text-sm hover:text-blue-600',
                    isHome ? 'text-[var(--color-muted-dark)] hover:text-[var(--color-cyan-dark)]' : 'text-[var(--color-muted)]'
                  )}
                >
                  <Phone className="h-4 w-4 flex-shrink-0" aria-hidden="true" /> {site.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className={cn(
                    'flex items-center gap-2 text-sm hover:text-blue-600',
                    isHome ? 'text-[var(--color-muted-dark)] hover:text-[var(--color-cyan-dark)]' : 'text-[var(--color-muted)]'
                  )}
                >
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
                className={cn(
                  'flex h-10 w-10 items-center justify-center rounded-full',
                  isHome
                    ? 'border border-[var(--color-border-dark)] bg-[var(--color-card-dark)] text-[var(--color-muted-dark)] hover:border-[var(--color-blue-dark)] hover:text-[var(--color-cyan-dark)]'
                    : 'glass-border bg-white text-slate-700 hover:border-blue-300 hover:text-blue-600'
                )}
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={site.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="BIGCREATER65 on Instagram"
                className={cn(
                  'flex h-10 w-10 items-center justify-center rounded-full',
                  isHome
                    ? 'border border-[var(--color-border-dark)] bg-[var(--color-card-dark)] text-[var(--color-muted-dark)] hover:border-[var(--color-blue-dark)] hover:text-[var(--color-cyan-dark)]'
                    : 'glass-border bg-white text-slate-700 hover:border-blue-300 hover:text-blue-600'
                )}
              >
                <InstagramIcon className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div>
            <p className={cn('text-sm font-semibold', isHome ? 'text-[var(--color-ink-dark)]' : 'text-slate-900')}>Explore</p>
            <ul className="mt-4 space-y-3">
              {footerLinks.explore.map((l) => (
                <li key={l.href}>
                  <Link
                    to={l.href}
                    className={cn(
                      'text-sm hover:text-blue-600',
                      isHome ? 'text-[var(--color-muted-dark)] hover:text-[var(--color-cyan-dark)]' : 'text-[var(--color-muted)]'
                    )}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className={cn('text-sm font-semibold', isHome ? 'text-[var(--color-ink-dark)]' : 'text-slate-900')}>Services</p>
            <ul className="mt-4 space-y-3">
              {services.slice(0, 6).map((s) => (
                <li key={s.slug}>
                  <Link
                    to={`/${s.slug}/`}
                    className={cn(
                      'text-sm hover:text-blue-600',
                      isHome ? 'text-[var(--color-muted-dark)] hover:text-[var(--color-cyan-dark)]' : 'text-[var(--color-muted)]'
                    )}
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div
          className={cn(
            'mt-12 flex flex-col items-start justify-between gap-4 border-t pt-6 sm:flex-row sm:items-center',
            isHome ? 'border-[var(--color-border-dark)]' : 'border-slate-200'
          )}
        >
          <p className={cn('text-xs', isHome ? 'text-[var(--color-muted-dark)]' : 'text-[var(--color-muted)]')}>
            &copy; {year} BIGCREATER65. Based in Jaipur, India &mdash; serving clients across India and internationally.
          </p>
          <div className="flex gap-6">
            {footerLinks.legal.map((l) => (
              <Link
                key={l.href}
                to={l.href}
                className={cn(
                  'text-xs hover:text-blue-600',
                  isHome ? 'text-[var(--color-muted-dark)] hover:text-[var(--color-cyan-dark)]' : 'text-[var(--color-muted)]'
                )}
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  )
}
