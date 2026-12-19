import { describe, it, expect, vi } from 'vitest'
import { render } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { Hero } from './Hero'

vi.mock('../three/Hero3D', () => ({
  Hero3D: ({ scrollProgress }: { scrollProgress?: { current: number } }) => (
    <div data-testid="hero3d-stub" data-has-scroll-progress={scrollProgress !== undefined} />
  ),
}))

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

  it('creates the pinned wrapper and passes a scrollProgress ref to Hero3D at/above the md breakpoint with motion enabled', () => {
    vi.stubGlobal('matchMedia', (q: string) => ({
      matches: q.includes('768') ? true : q.includes('reduce') ? false : false,
      media: q,
      addEventListener() {},
      removeEventListener() {},
    }))
    // jsdom has no real layout/scroll engine; ScrollTrigger's pin setup calls
    // window.scrollTo defensively, which jsdom otherwise logs as "not implemented".
    vi.stubGlobal('scrollTo', () => {})
    const { container, getByTestId } = render(<MemoryRouter><Hero /></MemoryRouter>)
    expect(container.querySelector('[data-hero-pin]')).not.toBeNull()
    expect(getByTestId('hero3d-stub').getAttribute('data-has-scroll-progress')).toBe('true')
  })
})
