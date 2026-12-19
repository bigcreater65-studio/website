import { describe, it, expect } from 'vitest'
import { render, fireEvent } from '@testing-library/react'
import { FaqSection } from './FaqSection'

const faqs = [
  { q: 'Q1', a: 'A1' },
  { q: 'Q2', a: 'A2' },
]

describe('FaqSection dark', () => {
  it('still expands an answer on click after restyling', () => {
    const { getByText } = render(<FaqSection faqs={faqs} />)
    fireEvent.click(getByText('Q2'))
    expect(getByText('A2')).toBeVisible()
  })
})
