import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { ComposedChartSection } from './ComposedChartSection';
import { composedData } from '../../data';

describe('ComposedChartSection', () => {
  it('renders without crashing', () => {
    const { container } = render(<ComposedChartSection />);
    expect(container).toBeTruthy();
  });

  it('renders the chart title', () => {
    render(<ComposedChartSection />);
    expect(
      screen.getByText('Revenue, Expenses & Profit Margin')
    ).toBeInTheDocument();
  });

  it('renders the chart description', () => {
    render(<ComposedChartSection />);
    expect(
      screen.getByText(/composed chart combining bar.*area.*and line/i)
    ).toBeInTheDocument();
  });

  it('is wrapped in a ChartCard with an h2 heading', () => {
    render(<ComposedChartSection />);
    const heading = screen.getByRole('heading', { level: 2 });
    expect(heading).toHaveTextContent('Revenue, Expenses & Profit Margin');
  });

  it('renders a Recharts responsive container', () => {
    const { container } = render(<ComposedChartSection />);
    const responsiveContainer = container.querySelector(
      '.recharts-responsive-container'
    );
    expect(responsiveContainer).toBeTruthy();
  });

  it('exports the component as a named export', async () => {
    const mod = await import('./ComposedChartSection');
    expect(mod.ComposedChartSection).toBeDefined();
    expect(typeof mod.ComposedChartSection).toBe('function');
  });

  it('uses composedData with correct structure', () => {
    expect(composedData.length).toBe(12);
    composedData.forEach((entry) => {
      expect(typeof entry.month).toBe('string');
      expect(typeof entry.revenue).toBe('number');
      expect(typeof entry.expenses).toBe('number');
      expect(typeof entry.profitMargin).toBe('number');
      expect(entry.revenue).toBeGreaterThan(0);
      expect(entry.expenses).toBeGreaterThan(0);
      expect(entry.profitMargin).toBeGreaterThan(0);
      expect(entry.profitMargin).toBeLessThan(100);
    });
  });

  it('has revenue always greater than expenses', () => {
    composedData.forEach((entry) => {
      expect(entry.revenue).toBeGreaterThan(entry.expenses);
    });
  });
});
