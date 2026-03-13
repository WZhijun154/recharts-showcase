import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import App from './App'

describe('App', () => {
  it('renders the main heading', () => {
    render(<App />)
    expect(screen.getByText('Recharts Showcase')).toBeInTheDocument()
  })

  it('renders the subtitle', () => {
    render(<App />)
    expect(
      screen.getByText('A comprehensive demo of the Recharts charting library')
    ).toBeInTheDocument()
  })

  it('renders without crashing', () => {
    const { container } = render(<App />)
    expect(container.querySelector('header')).toBeTruthy()
    expect(container.querySelector('main')).toBeTruthy()
  })

  it('applies Tailwind CSS classes', () => {
    const { container } = render(<App />)
    const wrapper = container.firstElementChild
    expect(wrapper).toHaveClass('min-h-screen')
  })
})
