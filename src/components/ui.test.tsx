import { describe, it, expect } from 'vitest'
import { render } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { Button, Card, Badge, Eyebrow, SectionHeading } from './ui'

describe('ui primitives without dark prop', () => {
  it('Button renders existing light classes', () => {
    const { container } = render(
      <MemoryRouter>
        <Button>Click</Button>
      </MemoryRouter>
    )
    expect(container.querySelector('button')?.className).toContain('bg-gradient-to-r')
    expect(container.querySelector('button')?.className).not.toContain('--color-bg-dark')
  })

  it('Card renders existing light classes', () => {
    const { container } = render(<Card>x</Card>)
    expect(container.firstChild).toHaveClass('glass-border')
  })

  it('Badge renders existing light classes', () => {
    const { container } = render(<Badge>x</Badge>)
    expect(container.firstChild).toHaveClass('bg-blue-50')
  })

  it('Eyebrow renders existing light classes', () => {
    const { container } = render(<Eyebrow>x</Eyebrow>)
    expect(container.firstChild).toHaveClass('text-blue-600')
  })

  it('SectionHeading renders existing light classes', () => {
    const { container } = render(<SectionHeading title="Title" />)
    expect(container.querySelector('h2')).toHaveClass('text-slate-900')
  })
})

describe('ui primitives with dark prop', () => {
  it('Button dark primary renders via SlideTextButton', () => {
    const { getByRole } = render(
      <MemoryRouter>
        <Button dark>Click</Button>
      </MemoryRouter>
    )
    expect(getByRole('button').className).toMatch(/dark/i)
  })

  it('Card dark renders dark token classes', () => {
    const { container } = render(<Card dark>x</Card>)
    expect((container.firstChild as Element)?.className).toMatch(/color-card-dark/)
  })

  it('Badge dark renders dark token classes', () => {
    const { container } = render(<Badge dark>x</Badge>)
    expect((container.firstChild as Element)?.className).toMatch(/dark/)
  })

  it('Eyebrow dark renders dark token classes', () => {
    const { container } = render(<Eyebrow dark>x</Eyebrow>)
    expect((container.firstChild as Element)?.className).toMatch(/dark/)
  })

  it('SectionHeading dark renders dark token classes', () => {
    const { container } = render(<SectionHeading title="Title" dark />)
    expect(container.querySelector('h2')?.className).toMatch(/dark/)
  })
})
