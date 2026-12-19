import { describe, it, expect, vi } from 'vitest'
import { render } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { Hero } from './Hero'

describe('Hero motion gating', () => {
  it('does not create a pinned ScrollTrigger under the md breakpoint', () => {
    vi.stubGlobal('matchMedia', (q: string) => ({ matches: q.includes('768') ? false : q.includes('reduce') ? false : false, media: q, addEventListener() {}, removeEventListener() {} }))
    const { container } = render(<MemoryRouter><Hero /></MemoryRouter>)
    // Pinning adds a wrapper element with a known test id only present on the pinned path.
    expect(container.querySelector('[data-hero-pin]')).toBeNull()
  })

  it('renders final, visible headline text under prefers-reduced-motion', () => {
    vi.stubGlobal('matchMedia', (q: string) => ({ matches: q.includes('reduce'), media: q, addEventListener() {}, removeEventListener() {} }))
    const { getByText } = render(<MemoryRouter><Hero /></MemoryRouter>)
    expect(getByText(/BUILD/i)).toBeVisible()
  })
})
