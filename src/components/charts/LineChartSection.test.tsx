import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { LineChartSection } from './LineChartSection';

describe('LineChartSection', () => {
  it('renders without crashing', () => {
    const { container } = render(<LineChartSection />);
    expect(container).toBeTruthy();
  });

  it('renders the chart title', () => {
    render(<LineChartSection />);
    expect(screen.getByText('Monthly Revenue')).toBeInTheDocument();
  });

  it('renders the chart description', () => {
    render(<LineChartSection />);
    expect(
      screen.getByText(/multi-series line chart showing revenue trends/i)
    ).toBeInTheDocument();
  });

  it('is wrapped in a ChartCard with an h2 heading', () => {
    render(<LineChartSection />);
    const heading = screen.getByRole('heading', { level: 2 });
    expect(heading).toHaveTextContent('Monthly Revenue');
  });

  it('renders a Recharts container', () => {
    const { container } = render(<LineChartSection />);
    const responsiveContainer = container.querySelector(
      '.recharts-responsive-container'
    );
    expect(responsiveContainer).toBeInTheDocument();
  });
});
