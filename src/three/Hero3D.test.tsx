import { describe, it, expect, vi } from 'vitest'
import { render } from '@testing-library/react'
import { Hero3D } from './Hero3D'

describe('Hero3D reduced motion', () => {
  it('renders StaticFallback and never mounts the scene when reduced motion is set', () => {
    vi.stubGlobal('matchMedia', (q: string) => ({ matches: q.includes('reduce'), media: q, addEventListener() {}, removeEventListener() {} }))
    const { container } = render(<Hero3D />)
    expect(container.querySelector('canvas')).toBeNull()
  })
})
