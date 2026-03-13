import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { BarChartSection } from './BarChartSection';

describe('BarChartSection', () => {
  it('renders without crashing', () => {
    const { container } = render(<BarChartSection />);
    expect(container).toBeTruthy();
  });

  it('renders the chart title', () => {
    render(<BarChartSection />);
    expect(screen.getByText('Monthly Revenue — Bar Charts')).toBeInTheDocument();
  });

  it('renders the chart description', () => {
    render(<BarChartSection />);
    expect(
      screen.getByText(/grouped and stacked bar charts/i)
    ).toBeInTheDocument();
  });

  it('is wrapped in a ChartCard with an h2 heading', () => {
    render(<BarChartSection />);
    const heading = screen.getByRole('heading', { level: 2 });
    expect(heading).toHaveTextContent('Monthly Revenue — Bar Charts');
  });

  it('renders sub-headings for grouped and stacked variants', () => {
    render(<BarChartSection />);
    const subHeadings = screen.getAllByRole('heading', { level: 3 });
    expect(subHeadings).toHaveLength(2);
    expect(subHeadings[0]).toHaveTextContent('Grouped');
    expect(subHeadings[1]).toHaveTextContent('Stacked');
  });

  it('renders two Recharts containers (one per chart variant)', () => {
    const { container } = render(<BarChartSection />);
    const responsiveContainers = container.querySelectorAll(
      '.recharts-responsive-container'
    );
    expect(responsiveContainers).toHaveLength(2);
  });

  it('exports the component as a named export', async () => {
    const mod = await import('./BarChartSection');
    expect(mod.BarChartSection).toBeDefined();
    expect(typeof mod.BarChartSection).toBe('function');
  });
});
