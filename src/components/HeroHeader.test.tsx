import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { HeroHeader } from './HeroHeader'

describe('HeroHeader', () => {
  it('renders the project title', () => {
    render(<HeroHeader />)
    expect(screen.getByText('Recharts Showcase')).toBeInTheDocument()
  })

  it('renders the subtitle', () => {
    render(<HeroHeader />)
    expect(
      screen.getByText(/comprehensive demo of every chart type/i)
    ).toBeInTheDocument()
  })

  it('renders a heading element with the title', () => {
    render(<HeroHeader />)
    const heading = screen.getByRole('heading', { level: 1 })
    expect(heading).toHaveTextContent('Recharts Showcase')
  })

  it('renders inside a header element', () => {
    const { container } = render(<HeroHeader />)
    const header = container.querySelector('header')
    expect(header).toBeTruthy()
  })

  it('has gradient background classes', () => {
    const { container } = render(<HeroHeader />)
    const header = container.querySelector('header')
    expect(header).toHaveClass('bg-gradient-to-br')
  })

  it('contains decorative elements', () => {
    const { container } = render(<HeroHeader />)
    const decorative = container.querySelectorAll('[aria-hidden="true"]')
    expect(decorative.length).toBeGreaterThanOrEqual(2)
  })

  it('is exported as a named export', () => {
    expect(typeof HeroHeader).toBe('function')
  })
})
