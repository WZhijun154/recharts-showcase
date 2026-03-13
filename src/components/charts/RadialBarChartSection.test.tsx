import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { RadialBarChartSection } from './RadialBarChartSection';
import { radialData } from '../../data';

describe('RadialBarChartSection', () => {
  it('renders without crashing', () => {
    const { container } = render(<RadialBarChartSection />);
    expect(container).toBeTruthy();
  });

  it('renders the chart title', () => {
    render(<RadialBarChartSection />);
    expect(screen.getByText('Task Completion')).toBeInTheDocument();
  });

  it('renders the chart description', () => {
    render(<RadialBarChartSection />);
    expect(
      screen.getByText(/radial bar chart showing completion percentages/i)
    ).toBeInTheDocument();
  });

  it('is wrapped in a ChartCard with an h2 heading', () => {
    render(<RadialBarChartSection />);
    const heading = screen.getByRole('heading', { level: 2 });
    expect(heading).toHaveTextContent('Task Completion');
  });

  it('renders a Recharts responsive container', () => {
    const { container } = render(<RadialBarChartSection />);
    const responsiveContainer = container.querySelector(
      '.recharts-responsive-container'
    );
    expect(responsiveContainer).toBeTruthy();
  });

  it('exports the component as a named export', async () => {
    const mod = await import('./RadialBarChartSection');
    expect(mod.RadialBarChartSection).toBeDefined();
    expect(typeof mod.RadialBarChartSection).toBe('function');
  });

  it('radialData has 6 entries with distinct fills', () => {
    expect(radialData.length).toBe(6);
    const fills = radialData.map((d) => d.fill);
    const uniqueFills = new Set(fills);
    expect(uniqueFills.size).toBe(radialData.length);
  });

  it('each radial entry has name, value, and fill', () => {
    radialData.forEach((entry) => {
      expect(typeof entry.name).toBe('string');
      expect(typeof entry.value).toBe('number');
      expect(entry.value).toBeGreaterThan(0);
      expect(entry.value).toBeLessThanOrEqual(100);
      expect(typeof entry.fill).toBe('string');
      expect(entry.fill).toMatch(/^#[0-9a-fA-F]{6}$/);
    });
  });
});
