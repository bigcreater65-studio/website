import { Container, Button } from '../components/ui'
import { whatsappHref } from '../data/site'

const items: { question: string; buttonLabel: string; to?: string; href?: string }[] = [
  {
    question: 'Need a Website for Your Business?',
    buttonLabel: 'Start Your Project',
    to: '/contact/',
  },
  {
    question: 'Looking for Customized Software?',
    buttonLabel: 'Request a Quote',
    to: '/contact/',
  },
  {
    question: 'Want More Customers Through Digital Marketing?',
    buttonLabel: 'Discuss on WhatsApp',
    href: whatsappHref('Hi! I’d like to discuss a digital marketing project with BIGCREATER65.'),
  },
]

export function QuickCtaStrip() {
  return (
    <section className="border-y border-slate-200 bg-[var(--color-bg-secondary)] py-14">
      <Container>
        <div className="grid gap-6 sm:grid-cols-3">
          {items.map((item) => (
            <div key={item.question} className="flex flex-col items-start gap-4">
              <p className="text-base font-semibold text-slate-900">{item.question}</p>
              <Button to={item.to} href={item.href} variant="secondary">
                {item.buttonLabel}
              </Button>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
