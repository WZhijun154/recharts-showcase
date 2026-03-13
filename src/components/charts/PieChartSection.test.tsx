import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { PieChartSection } from './PieChartSection';
import { salesByCategoryData } from '../../data';

describe('PieChartSection', () => {
  it('renders without crashing', () => {
    const { container } = render(<PieChartSection />);
    expect(container).toBeTruthy();
  });

  it('renders the chart title', () => {
    render(<PieChartSection />);
    expect(screen.getByText('Sales by Category')).toBeInTheDocument();
  });

  it('renders the chart description', () => {
    render(<PieChartSection />);
    expect(
      screen.getByText(/pie chart showing revenue distribution/i)
    ).toBeInTheDocument();
  });

  it('is wrapped in a ChartCard with an h2 heading', () => {
    render(<PieChartSection />);
    const heading = screen.getByRole('heading', { level: 2 });
    expect(heading).toHaveTextContent('Sales by Category');
  });

  it('renders a Recharts responsive container', () => {
    const { container } = render(<PieChartSection />);
    const responsiveContainer = container.querySelector(
      '.recharts-responsive-container'
    );
    expect(responsiveContainer).toBeTruthy();
  });

  it('exports the component as a named export', async () => {
    const mod = await import('./PieChartSection');
    expect(mod.PieChartSection).toBeDefined();
    expect(typeof mod.PieChartSection).toBe('function');
  });

  it('uses salesByCategoryData which has the expected number of entries', () => {
    expect(salesByCategoryData).toHaveLength(8);
    salesByCategoryData.forEach((entry) => {
      expect(entry.name).toBeTruthy();
      expect(entry.value).toBeGreaterThan(0);
    });
  });
});
