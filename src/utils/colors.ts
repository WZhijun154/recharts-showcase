/**
 * Shared color palette for consistent chart styling across the application.
 *
 * These colors are Tailwind-inspired and chosen for:
 * - Good contrast on both light and dark backgrounds
 * - Distinguishable in charts with multiple series
 * - Accessible color combinations
 */

/** Primary chart colors — use for multi-series charts */
export const CHART_COLORS = {
  indigo: '#6366f1',
  cyan: '#06b6d4',
  amber: '#f59e0b',
  orange: '#f97316',
  emerald: '#10b981',
  violet: '#8b5cf6',
  pink: '#ec4899',
  teal: '#14b8a6',
  yellow: '#eab308',
  rose: '#f43f5e',
} as const;

/** Ordered array for indexed access (pie charts, treemaps, etc.) */
export const CHART_PALETTE = [
  CHART_COLORS.indigo,
  CHART_COLORS.cyan,
  CHART_COLORS.amber,
  CHART_COLORS.orange,
  CHART_COLORS.emerald,
  CHART_COLORS.violet,
  CHART_COLORS.pink,
  CHART_COLORS.teal,
  CHART_COLORS.yellow,
  CHART_COLORS.rose,
] as const;

/** Tooltip / axis styling shared across all charts */
export const TOOLTIP_STYLE = {
  backgroundColor: '#1f2937',
  border: 'none',
  borderRadius: '0.5rem',
  color: '#f9fafb',
} as const;

/** Grid and axis colors */
export const AXIS_COLORS = {
  grid: '#e5e7eb',
  gridDark: '#374151',
  tick: '#6b7280',
  tickLight: '#9ca3af',
} as const;

/** Animation defaults */
export const ANIMATION = {
  duration: 1500,
  beginDelay: 0,
} as const;
