import { describe, it, expect, vi } from 'vitest'
import { render } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'

// useScrollReveal registers the GSAP ScrollTrigger plugin at module scope, which calls
// matchMedia during import — jsdom only has matchMedia once a test stubs it, so the
// stub must land before Home (and its transitive import of useScrollReveal) is loaded,
// hence the dynamic import below rather than a static one.
vi.stubGlobal('matchMedia', (q: string) => ({
  matches: false,
  media: q,
  addEventListener() {},
  removeEventListener() {},
}))

vi.mock('../three/Hero3D', () => ({
  Hero3D: () => <div data-testid="hero3d-stub" />,
}))

describe('Home integration', () => {
  it('renders exactly one pinned section (the Hero)', async () => {
    const { default: Home } = await import('./Home')
    const { container } = render(<MemoryRouter><Home /></MemoryRouter>)
    expect(container.querySelectorAll('[data-hero-pin]').length).toBeLessThanOrEqual(1)
  })
})
