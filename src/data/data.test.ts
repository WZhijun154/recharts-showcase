import { describe, it, expect } from 'vitest';
import { monthlyRevenueData } from './monthlyRevenue';
import { websiteTrafficData } from './websiteTraffic';
import { salesByCategoryData } from './salesByCategory';
import { performanceMetricsData } from './performanceMetrics';
import { scatterDatasets } from './scatterData';
import { funnelData } from './funnelData';
import { radialData } from './radialData';

describe('monthlyRevenueData', () => {
  it('has 12 months of data', () => {
    expect(monthlyRevenueData).toHaveLength(12);
  });

  it('each entry has month and three product fields', () => {
    for (const entry of monthlyRevenueData) {
      expect(typeof entry.month).toBe('string');
      expect(typeof entry.productA).toBe('number');
      expect(typeof entry.productB).toBe('number');
      expect(typeof entry.productC).toBe('number');
    }
  });
});

describe('websiteTrafficData', () => {
  it('has at least 7 entries', () => {
    expect(websiteTrafficData.length).toBeGreaterThanOrEqual(7);
  });

  it('each entry has date, pageViews, sessions, bounceRate', () => {
    for (const entry of websiteTrafficData) {
      expect(typeof entry.date).toBe('string');
      expect(typeof entry.pageViews).toBe('number');
      expect(typeof entry.sessions).toBe('number');
      expect(typeof entry.bounceRate).toBe('number');
    }
  });
});

describe('salesByCategoryData', () => {
  it('has at least 5 categories', () => {
    expect(salesByCategoryData.length).toBeGreaterThanOrEqual(5);
  });

  it('each entry has name, value, and color', () => {
    for (const entry of salesByCategoryData) {
      expect(typeof entry.name).toBe('string');
      expect(typeof entry.value).toBe('number');
      expect(typeof entry.color).toBe('string');
    }
  });
});

describe('performanceMetricsData', () => {
  it('has at least 5 metrics', () => {
    expect(performanceMetricsData.length).toBeGreaterThanOrEqual(5);
  });

  it('each entry has subject, teamA, teamB, fullMark', () => {
    for (const entry of performanceMetricsData) {
      expect(typeof entry.subject).toBe('string');
      expect(typeof entry.teamA).toBe('number');
      expect(typeof entry.teamB).toBe('number');
      expect(typeof entry.fullMark).toBe('number');
    }
  });
});

describe('scatterDatasets', () => {
  it('has at least 2 datasets', () => {
    expect(scatterDatasets.length).toBeGreaterThanOrEqual(2);
  });

  it('each dataset has name, color, and data array', () => {
    for (const dataset of scatterDatasets) {
      expect(typeof dataset.name).toBe('string');
      expect(typeof dataset.color).toBe('string');
      expect(Array.isArray(dataset.data)).toBe(true);
      expect(dataset.data.length).toBeGreaterThan(0);
    }
  });

  it('each data point has x, y, z numbers', () => {
    for (const dataset of scatterDatasets) {
      for (const point of dataset.data) {
        expect(typeof point.x).toBe('number');
        expect(typeof point.y).toBe('number');
        expect(typeof point.z).toBe('number');
      }
    }
  });
});

describe('funnelData', () => {
  it('has at least 4 funnel stages', () => {
    expect(funnelData.length).toBeGreaterThanOrEqual(4);
  });

  it('values decrease through the funnel', () => {
    for (let i = 1; i < funnelData.length; i++) {
      expect(funnelData[i].value).toBeLessThan(funnelData[i - 1].value);
    }
  });

  it('each entry has name, value, fill', () => {
    for (const entry of funnelData) {
      expect(typeof entry.name).toBe('string');
      expect(typeof entry.value).toBe('number');
      expect(typeof entry.fill).toBe('string');
    }
  });
});

describe('radialData', () => {
  it('has at least 4 entries', () => {
    expect(radialData.length).toBeGreaterThanOrEqual(4);
  });

  it('values are between 0 and 100', () => {
    for (const entry of radialData) {
      expect(entry.value).toBeGreaterThanOrEqual(0);
      expect(entry.value).toBeLessThanOrEqual(100);
    }
  });

  it('each entry has name, value, fill', () => {
    for (const entry of radialData) {
      expect(typeof entry.name).toBe('string');
      expect(typeof entry.value).toBe('number');
      expect(typeof entry.fill).toBe('string');
    }
  });
});
