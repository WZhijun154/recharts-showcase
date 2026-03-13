import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { FunnelChartSection } from './FunnelChartSection';
import { funnelData } from '../../data';

describe('FunnelChartSection', () => {
  it('renders without crashing', () => {
    const { container } = render(<FunnelChartSection />);
    expect(container).toBeTruthy();
  });

  it('renders the chart title', () => {
    render(<FunnelChartSection />);
    expect(screen.getByText('Conversion Funnel')).toBeInTheDocument();
  });

  it('renders the chart description', () => {
    render(<FunnelChartSection />);
    expect(
      screen.getByText(/funnel chart showing user conversion stages/i)
    ).toBeInTheDocument();
  });

  it('is wrapped in a ChartCard with an h2 heading', () => {
    render(<FunnelChartSection />);
    const heading = screen.getByRole('heading', { level: 2 });
    expect(heading).toHaveTextContent('Conversion Funnel');
  });

  it('renders a Recharts responsive container', () => {
    const { container } = render(<FunnelChartSection />);
    const responsiveContainer = container.querySelector(
      '.recharts-responsive-container'
    );
    expect(responsiveContainer).toBeTruthy();
  });

  it('exports the component as a named export', async () => {
    const mod = await import('./FunnelChartSection');
    expect(mod.FunnelChartSection).toBeDefined();
    expect(typeof mod.FunnelChartSection).toBe('function');
  });

  it('funnelData has 6 stages with descending values', () => {
    expect(funnelData.length).toBe(6);
    for (let i = 1; i < funnelData.length; i++) {
      expect(funnelData[i].value).toBeLessThan(funnelData[i - 1].value);
    }
  });

  it('each funnel stage has name, value, and fill', () => {
    funnelData.forEach((entry) => {
      expect(typeof entry.name).toBe('string');
      expect(entry.name.length).toBeGreaterThan(0);
      expect(typeof entry.value).toBe('number');
      expect(entry.value).toBeGreaterThan(0);
      expect(typeof entry.fill).toBe('string');
      expect(entry.fill).toMatch(/^#[0-9a-fA-F]{6}$/);
    });
  });

  it('funnelData contains expected stage names', () => {
    const names = funnelData.map((d) => d.name);
    expect(names).toContain('Website Visits');
    expect(names).toContain('Purchase');
  });
});
