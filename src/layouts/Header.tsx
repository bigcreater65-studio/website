import { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { nav } from '../data/site'
import { Button, Container } from '../components/ui'
import { Logo } from '../components/Logo'

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  return (
    <header
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        scrolled ? 'bg-white/90 backdrop-blur-md border-b border-slate-200/90 shadow-xs' : 'bg-white/70 backdrop-blur-sm border-b border-slate-100'
      }`}
    >
      <Container className="flex h-18 items-center justify-between py-4">
        <NavLink to="/" className="flex items-center gap-2.5 text-lg font-bold tracking-tight text-slate-900" onClick={() => setMobileOpen(false)}>
          <Logo />
          BIG<span className="text-gradient">CREATER65</span>
        </NavLink>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {nav.map((item) => (
            <NavLink
              key={item.href}
              to={item.href}
              end={item.href === '/'}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors hover:text-blue-600 ${
                  isActive ? 'text-blue-600' : 'text-slate-600'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden md:block">
          <Button to="/contact/" variant="primary" className="!px-5 !py-2.5 !text-sm">
            Let&rsquo;s Talk
          </Button>
        </div>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-lg p-2 text-slate-900 md:hidden"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </Container>

      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white md:hidden">
          <Container className="flex flex-col gap-1 py-4">
            {nav.map((item) => (
              <NavLink
                key={item.href}
                to={item.href}
                end={item.href === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-3 text-base font-medium ${isActive ? 'bg-blue-50 text-blue-600' : 'text-slate-700'}`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <Button to="/contact/" variant="primary" className="mt-2 w-full" onClick={() => setMobileOpen(false)}>
              Let&rsquo;s Talk
            </Button>
          </Container>
        </div>
      )}
    </header>
  )
}
