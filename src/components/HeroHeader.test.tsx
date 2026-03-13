import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { HeroHeader } from './HeroHeader';

describe('HeroHeader', () => {
  const defaultProps = { isDark: false, onToggleDark: () => {} };

  it('renders the project title', () => {
    render(<HeroHeader {...defaultProps} />);
    expect(screen.getByText('Recharts Showcase')).toBeInTheDocument();
  });

  it('renders the subtitle', () => {
    render(<HeroHeader {...defaultProps} />);
    expect(
      screen.getByText(/comprehensive demo of every chart type/i)
    ).toBeInTheDocument();
  });

  it('renders an h1 heading', () => {
    render(<HeroHeader {...defaultProps} />);
    expect(
      screen.getByRole('heading', { level: 1, name: 'Recharts Showcase' })
    ).toBeInTheDocument();
  });

  it('renders a header element', () => {
    render(<HeroHeader {...defaultProps} />);
    expect(screen.getByRole('banner')).toBeInTheDocument();
  });

  it('has gradient background classes', () => {
    render(<HeroHeader {...defaultProps} />);
    const header = screen.getByRole('banner');
    expect(header).toHaveClass('bg-gradient-to-br');
  });

  it('contains decorative elements with aria-hidden', () => {
    const { container } = render(<HeroHeader {...defaultProps} />);
    const decorative = container.querySelectorAll('[aria-hidden="true"]');
    expect(decorative.length).toBeGreaterThanOrEqual(2);
  });

  it('is exported as a named export', () => {
    expect(typeof HeroHeader).toBe('function');
  });

  it('renders the DarkModeToggle button', () => {
    render(<HeroHeader {...defaultProps} />);
    expect(screen.getByRole('button')).toBeInTheDocument();
  });

  it('calls onToggleDark when toggle is clicked', () => {
    const onToggleDark = vi.fn();
    render(<HeroHeader isDark={false} onToggleDark={onToggleDark} />);
    fireEvent.click(screen.getByRole('button'));
    expect(onToggleDark).toHaveBeenCalledTimes(1);
  });

  it('passes isDark to DarkModeToggle — shows sun icon in dark mode', () => {
    render(<HeroHeader isDark={true} onToggleDark={() => {}} />);
    expect(screen.getByRole('button')).toHaveAttribute(
      'aria-label',
      'Switch to light mode'
    );
  });

  it('passes isDark to DarkModeToggle — shows moon icon in light mode', () => {
    render(<HeroHeader isDark={false} onToggleDark={() => {}} />);
    expect(screen.getByRole('button')).toHaveAttribute(
      'aria-label',
      'Switch to dark mode'
    );
  });
});
