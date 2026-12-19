import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

export function Accordion({ items }: { items: { q: string; a: string }[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <div className="divide-y divide-[var(--color-border-dark)] rounded-2xl border border-[var(--color-border-dark)] bg-[var(--color-card-dark)]">
      {items.map((item, i) => {
        const isOpen = openIndex === i
        const panelId = `faq-panel-${i}`
        const buttonId = `faq-button-${i}`
        return (
          <div key={item.q}>
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left text-base font-semibold text-[var(--color-ink-dark)] hover:text-[var(--color-cyan-dark)] transition-colors"
              >
                <span>{item.q}</span>
                <ChevronDown
                  aria-hidden="true"
                  className={`h-5 w-5 flex-shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180 text-[var(--color-cyan-dark)]' : 'text-[var(--color-muted-dark)]'}`}
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="px-6 pb-5 text-sm leading-relaxed text-[var(--color-muted-dark)]"
            >
              {item.a}
            </div>
          </div>
        )
      })}
    </div>
  )
}
