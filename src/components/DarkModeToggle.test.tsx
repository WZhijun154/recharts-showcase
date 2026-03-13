import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { DarkModeToggle } from './DarkModeToggle';

describe('DarkModeToggle', () => {
  it('renders a button', () => {
    render(<DarkModeToggle isDark={false} onToggle={() => {}} />);
    expect(screen.getByRole('button')).toBeInTheDocument();
  });

  it('shows moon icon when in light mode', () => {
    render(<DarkModeToggle isDark={false} onToggle={() => {}} />);
    const button = screen.getByRole('button');
    expect(button).toHaveAttribute('aria-label', 'Switch to dark mode');
  });

  it('shows sun icon when in dark mode', () => {
    render(<DarkModeToggle isDark={true} onToggle={() => {}} />);
    const button = screen.getByRole('button');
    expect(button).toHaveAttribute('aria-label', 'Switch to light mode');
  });

  it('calls onToggle when clicked', () => {
    const onToggle = vi.fn();
    render(<DarkModeToggle isDark={false} onToggle={onToggle} />);
    fireEvent.click(screen.getByRole('button'));
    expect(onToggle).toHaveBeenCalledTimes(1);
  });

  it('calls onToggle on each click', () => {
    const onToggle = vi.fn();
    render(<DarkModeToggle isDark={false} onToggle={onToggle} />);
    const button = screen.getByRole('button');
    fireEvent.click(button);
    fireEvent.click(button);
    expect(onToggle).toHaveBeenCalledTimes(2);
  });

  it('renders an SVG icon', () => {
    const { container } = render(
      <DarkModeToggle isDark={false} onToggle={() => {}} />
    );
    const svg = container.querySelector('svg');
    expect(svg).toBeTruthy();
  });

  it('has accessible aria-hidden on the SVG icon', () => {
    const { container } = render(
      <DarkModeToggle isDark={false} onToggle={() => {}} />
    );
    const svg = container.querySelector('svg');
    expect(svg).toHaveAttribute('aria-hidden', 'true');
  });

  it('is exported as a named export', () => {
    expect(typeof DarkModeToggle).toBe('function');
  });
});
