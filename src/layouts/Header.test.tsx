import { describe, it, expect } from 'vitest'
import { render } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { Header } from './Header'

describe('Header theme by route', () => {
  it('renders light classes on /about/', () => {
    const { container } = render(<MemoryRouter initialEntries={['/about/']}><Header /></MemoryRouter>)
    expect(container.querySelector('header')?.className).toContain('bg-white')
  })
  it('renders dark classes on /', () => {
    const { container } = render(<MemoryRouter initialEntries={['/']}><Header /></MemoryRouter>)
    expect(container.querySelector('header')?.className).not.toContain('bg-white')
  })
})
