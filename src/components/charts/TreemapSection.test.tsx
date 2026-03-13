import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { TreemapSection } from './TreemapSection';
import { treemapData } from '../../data';

describe('TreemapSection', () => {
  it('renders without crashing', () => {
    const { container } = render(<TreemapSection />);
    expect(container).toBeTruthy();
  });

  it('renders the chart title', () => {
    render(<TreemapSection />);
    expect(screen.getByText('Department Budgets')).toBeInTheDocument();
  });

  it('renders the chart description', () => {
    render(<TreemapSection />);
    expect(
      screen.getByText(/treemap showing budget allocation/i)
    ).toBeInTheDocument();
  });

  it('is wrapped in a ChartCard with an h2 heading', () => {
    render(<TreemapSection />);
    const heading = screen.getByRole('heading', { level: 2 });
    expect(heading).toHaveTextContent('Department Budgets');
  });

  it('renders a Recharts responsive container', () => {
    const { container } = render(<TreemapSection />);
    const responsiveContainer = container.querySelector(
      '.recharts-responsive-container'
    );
    expect(responsiveContainer).toBeTruthy();
  });

  it('exports the component as a named export', async () => {
    const mod = await import('./TreemapSection');
    expect(mod.TreemapSection).toBeDefined();
    expect(typeof mod.TreemapSection).toBe('function');
  });

  it('treemapData has 5 top-level departments', () => {
    expect(treemapData.length).toBe(5);
  });

  it('each department has children with size values', () => {
    treemapData.forEach((department) => {
      expect(typeof department.name).toBe('string');
      expect(department.children).toBeDefined();
      expect(department.children!.length).toBeGreaterThan(0);
      department.children!.forEach((child) => {
        expect(typeof child.name).toBe('string');
        expect(typeof child.size).toBe('number');
        expect(child.size!).toBeGreaterThan(0);
      });
    });
  });

  it('each department has a distinct color', () => {
    const colors = treemapData.map((d) => d.color);
    const uniqueColors = new Set(colors);
    expect(uniqueColors.size).toBe(treemapData.length);
  });
});
