import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { ChartCard } from './ChartCard';

describe('ChartCard', () => {
  it('renders the title', () => {
    render(
      <ChartCard title="Test Title" description="Test Description">
        <div>Chart content</div>
      </ChartCard>
    );
    expect(screen.getByText('Test Title')).toBeInTheDocument();
  });

  it('renders the description', () => {
    render(
      <ChartCard title="Test Title" description="Test Description">
        <div>Chart content</div>
      </ChartCard>
    );
    expect(screen.getByText('Test Description')).toBeInTheDocument();
  });

  it('renders children content', () => {
    render(
      <ChartCard title="Test Title" description="Test Description">
        <div data-testid="chart-child">Chart goes here</div>
      </ChartCard>
    );
    expect(screen.getByTestId('chart-child')).toBeInTheDocument();
    expect(screen.getByText('Chart goes here')).toBeInTheDocument();
  });

  it('has Tailwind shadow, rounded, and padding classes', () => {
    const { container } = render(
      <ChartCard title="Title" description="Desc">
        <div>Content</div>
      </ChartCard>
    );
    const card = container.firstElementChild as HTMLElement;
    expect(card.className).toContain('shadow-lg');
    expect(card.className).toContain('rounded-2xl');
    expect(card.className).toContain('p-6');
  });

  it('renders title as an h2 element', () => {
    render(
      <ChartCard title="Heading Test" description="Desc">
        <div>Content</div>
      </ChartCard>
    );
    const heading = screen.getByRole('heading', { level: 2 });
    expect(heading).toHaveTextContent('Heading Test');
  });

  it('has hover transition classes for scale and shadow', () => {
    const { container } = render(
      <ChartCard title="Hover Test" description="Desc">
        <div>Content</div>
      </ChartCard>
    );
    const card = container.firstElementChild as HTMLElement;
    expect(card.className).toContain('transition-all');
    expect(card.className).toContain('duration-300');
    expect(card.className).toContain('hover:shadow-xl');
    expect(card.className).toContain('hover:scale-[1.02]');
  });

  it('has dark mode background class', () => {
    const { container } = render(
      <ChartCard title="Dark Test" description="Desc">
        <div>Content</div>
      </ChartCard>
    );
    const card = container.firstElementChild as HTMLElement;
    expect(card.className).toContain('dark:bg-gray-800');
  });
});
