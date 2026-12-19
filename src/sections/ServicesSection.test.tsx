import { describe, it, expect, vi } from 'vitest'
import { render } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'

// useScrollReveal registers the GSAP ScrollTrigger plugin at module scope, which calls
// matchMedia during import — jsdom only has matchMedia once a test stubs it, so the
// stub must land before ServicesSection (and its transitive import of useScrollReveal)
// is loaded, hence the dynamic import below rather than a static one.
vi.stubGlobal('matchMedia', (q: string) => ({
  matches: false,
  media: q,
  addEventListener() {},
  removeEventListener() {},
}))

describe('ServicesSection dark', () => {
  it('renders service cards wrapped in MouseEffectCard markup', async () => {
    const { ServicesSection } = await import('./ServicesSection')
    const { container } = render(
      <MemoryRouter>
        <ServicesSection />
      </MemoryRouter>
    )
    expect(container.querySelector('[data-kokonut-card]')).not.toBeNull()
  })
})
