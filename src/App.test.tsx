import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, beforeEach, vi } from 'vitest'
import App from './App'

describe('App', () => {
  beforeEach(() => {
    localStorage.clear()
    document.documentElement.classList.remove('dark')
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: vi.fn((query: string) => ({
        matches: false,
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      })),
    })
  })

  it('renders the HeroHeader with project title', () => {
    render(<App />)
    expect(screen.getByText('Recharts Showcase')).toBeInTheDocument()
  })

  it('renders the HeroHeader subtitle', () => {
    render(<App />)
    expect(
      screen.getByText(/comprehensive demo of every chart type/i)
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

  it('uses responsive grid layout with md:grid-cols-2', () => {
    const { container } = render(<App />)
    const grid = container.querySelector('.grid')
    expect(grid).toBeTruthy()
    expect(grid).toHaveClass('grid-cols-1')
    expect(grid).toHaveClass('md:grid-cols-2')
  })

  it('has consistent gap between chart cards', () => {
    const { container } = render(<App />)
    const grid = container.querySelector('.grid')
    expect(grid).toHaveClass('gap-8')
  })

  it('wraps charts in a max-width container', () => {
    const { container } = render(<App />)
    const main = container.querySelector('main')
    expect(main).toHaveClass('max-w-7xl')
    expect(main).toHaveClass('mx-auto')
  })

  it('renders all 10 chart sections', () => {
    render(<App />)
    const expectedTitles = [
      'Monthly Revenue',
      'Website Traffic',
      'Monthly Revenue — Bar Charts',
      'Sales by Category',
      'Performance Comparison',
      'Height vs Weight Distribution',
      'Revenue, Expenses & Profit Margin',
      'Department Budgets',
      'Task Completion',
      'Conversion Funnel',
    ]
    for (const title of expectedTitles) {
      expect(screen.getByText(title)).toBeInTheDocument()
    }
  })

  it('renders 10 recharts containers', () => {
    const { container } = render(<App />)
    const chartContainers = container.querySelectorAll(
      '.recharts-responsive-container'
    )
    // At least 10 chart containers (BarChart has 2)
    expect(chartContainers.length).toBeGreaterThanOrEqual(10)
  })

  it('has dark mode support classes on root div', () => {
    const { container } = render(<App />)
    const wrapper = container.firstElementChild
    expect(wrapper).toHaveClass('dark:bg-gray-950')
    expect(wrapper).toHaveClass('dark:text-gray-100')
  })

  it('renders the DarkModeToggle button', () => {
    render(<App />)
    expect(screen.getByRole('button')).toBeInTheDocument()
  })

  it('toggles dark mode when button is clicked', () => {
    render(<App />)
    const button = screen.getByRole('button')
    expect(document.documentElement.classList.contains('dark')).toBe(false)
    fireEvent.click(button)
    expect(document.documentElement.classList.contains('dark')).toBe(true)
    fireEvent.click(button)
    expect(document.documentElement.classList.contains('dark')).toBe(false)
  })
})
