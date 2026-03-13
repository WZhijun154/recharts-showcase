import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { RadarChartSection } from './RadarChartSection';
import { performanceMetricsData } from '../../data';

describe('RadarChartSection', () => {
  it('renders without crashing', () => {
    const { container } = render(<RadarChartSection />);
    expect(container).toBeTruthy();
  });

  it('renders the chart title', () => {
    render(<RadarChartSection />);
    expect(screen.getByText('Performance Comparison')).toBeInTheDocument();
  });

  it('renders the chart description', () => {
    render(<RadarChartSection />);
    expect(
      screen.getByText(/radar chart comparing multi-dimensional performance/i)
    ).toBeInTheDocument();
  });

  it('is wrapped in a ChartCard with an h2 heading', () => {
    render(<RadarChartSection />);
    const heading = screen.getByRole('heading', { level: 2 });
    expect(heading).toHaveTextContent('Performance Comparison');
  });

  it('renders a Recharts responsive container', () => {
    const { container } = render(<RadarChartSection />);
    const responsiveContainer = container.querySelector(
      '.recharts-responsive-container'
    );
    expect(responsiveContainer).toBeTruthy();
  });

  it('exports the component as a named export', async () => {
    const mod = await import('./RadarChartSection');
    expect(mod.RadarChartSection).toBeDefined();
    expect(typeof mod.RadarChartSection).toBe('function');
  });

  it('uses performanceMetricsData with expected structure for radar comparison', () => {
    expect(performanceMetricsData.length).toBeGreaterThanOrEqual(5);
    performanceMetricsData.forEach((entry) => {
      expect(entry.subject).toBeTruthy();
      expect(typeof entry.teamA).toBe('number');
      expect(typeof entry.teamB).toBe('number');
      expect(entry.fullMark).toBe(100);
    });
  });
});
