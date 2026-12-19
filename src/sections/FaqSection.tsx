import { Container, SectionHeading } from '../components/ui'
import { Accordion } from '../components/Accordion'

export function FaqSection({
  faqs,
  eyebrow = 'FAQ',
  title = 'Frequently Asked Questions',
}: {
  faqs: { q: string; a: string }[]
  eyebrow?: string
  title?: string
}) {
  return (
    <section className="bg-[var(--color-bg-dark)] py-20 sm:py-28">
      <Container className="max-w-3xl">
        <SectionHeading dark eyebrow={eyebrow} title={title} align="left" />
        <Accordion items={faqs} />
      </Container>
    </section>
  )
}
