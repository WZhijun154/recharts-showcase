import { describe, it, expect } from 'vitest';
import {
  CHART_COLORS,
  CHART_PALETTE,
  TOOLTIP_STYLE,
  AXIS_COLORS,
  ANIMATION,
} from './colors';

describe('CHART_COLORS', () => {
  it('contains 10 named colors', () => {
    const keys = Object.keys(CHART_COLORS);
    expect(keys).toHaveLength(10);
  });

  it('has indigo as first color', () => {
    expect(CHART_COLORS.indigo).toBe('#6366f1');
  });

  it('all values are hex color strings', () => {
    for (const color of Object.values(CHART_COLORS)) {
      expect(color).toMatch(/^#[0-9a-f]{6}$/);
    }
  });

  it('has no duplicate colors', () => {
    const values = Object.values(CHART_COLORS);
    const unique = new Set(values);
    expect(unique.size).toBe(values.length);
  });
});

describe('CHART_PALETTE', () => {
  it('is an array of 10 colors', () => {
    expect(CHART_PALETTE).toHaveLength(10);
  });

  it('first element matches CHART_COLORS.indigo', () => {
    expect(CHART_PALETTE[0]).toBe(CHART_COLORS.indigo);
  });

  it('contains all CHART_COLORS values', () => {
    for (const color of Object.values(CHART_COLORS)) {
      expect(CHART_PALETTE).toContain(color);
    }
  });

  it('all elements are hex color strings', () => {
    for (const color of CHART_PALETTE) {
      expect(color).toMatch(/^#[0-9a-f]{6}$/);
    }
  });
});

describe('TOOLTIP_STYLE', () => {
  it('has dark background color', () => {
    expect(TOOLTIP_STYLE.backgroundColor).toBe('#1f2937');
  });

  it('has no border', () => {
    expect(TOOLTIP_STYLE.border).toBe('none');
  });

  it('has rounded corners', () => {
    expect(TOOLTIP_STYLE.borderRadius).toBe('0.5rem');
  });

  it('has light text color', () => {
    expect(TOOLTIP_STYLE.color).toBe('#f9fafb');
  });
});

describe('AXIS_COLORS', () => {
  it('has grid and tick colors', () => {
    expect(AXIS_COLORS.grid).toBeDefined();
    expect(AXIS_COLORS.gridDark).toBeDefined();
    expect(AXIS_COLORS.tick).toBeDefined();
    expect(AXIS_COLORS.tickLight).toBeDefined();
  });

  it('all values are hex color strings', () => {
    for (const color of Object.values(AXIS_COLORS)) {
      expect(color).toMatch(/^#[0-9a-f]{6}$/);
    }
  });
});

describe('ANIMATION', () => {
  it('has duration of 1500ms', () => {
    expect(ANIMATION.duration).toBe(1500);
  });

  it('has beginDelay of 0', () => {
    expect(ANIMATION.beginDelay).toBe(0);
  });
});
