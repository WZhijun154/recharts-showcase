import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { ScatterChartSection } from './ScatterChartSection';
import { scatterDatasets } from '../../data';

describe('ScatterChartSection', () => {
  it('renders without crashing', () => {
    const { container } = render(<ScatterChartSection />);
    expect(container).toBeTruthy();
  });

  it('renders the chart title', () => {
    render(<ScatterChartSection />);
    expect(screen.getByText('Height vs Weight Distribution')).toBeInTheDocument();
  });

  it('renders the chart description', () => {
    render(<ScatterChartSection />);
    expect(
      screen.getByText(/scatter plot showing the relationship between height and weight/i)
    ).toBeInTheDocument();
  });

  it('is wrapped in a ChartCard with an h2 heading', () => {
    render(<ScatterChartSection />);
    const heading = screen.getByRole('heading', { level: 2 });
    expect(heading).toHaveTextContent('Height vs Weight Distribution');
  });

  it('renders a Recharts responsive container', () => {
    const { container } = render(<ScatterChartSection />);
    const responsiveContainer = container.querySelector(
      '.recharts-responsive-container'
    );
    expect(responsiveContainer).toBeTruthy();
  });

  it('exports the component as a named export', async () => {
    const mod = await import('./ScatterChartSection');
    expect(mod.ScatterChartSection).toBeDefined();
    expect(typeof mod.ScatterChartSection).toBe('function');
  });

  it('uses scatterDatasets with multiple categories', () => {
    expect(scatterDatasets.length).toBeGreaterThanOrEqual(2);
    scatterDatasets.forEach((dataset) => {
      expect(dataset.name).toBeTruthy();
      expect(dataset.color).toBeTruthy();
      expect(dataset.data.length).toBeGreaterThan(0);
      dataset.data.forEach((point) => {
        expect(typeof point.x).toBe('number');
        expect(typeof point.y).toBe('number');
        expect(typeof point.z).toBe('number');
      });
    });
  });

  it('has distinct colors for each scatter category', () => {
    const colors = scatterDatasets.map((d) => d.color);
    const uniqueColors = new Set(colors);
    expect(uniqueColors.size).toBe(colors.length);
  });
});
