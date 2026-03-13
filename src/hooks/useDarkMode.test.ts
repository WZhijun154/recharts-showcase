import { renderHook, act } from '@testing-library/react';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { useDarkMode } from './useDarkMode';

const STORAGE_KEY = 'recharts-showcase-dark-mode';

describe('useDarkMode', () => {
  let matchMediaListeners: Array<(e: MediaQueryListEvent) => void>;

  beforeEach(() => {
    // Clear localStorage
    localStorage.clear();
    // Remove dark class
    document.documentElement.classList.remove('dark');
    // Reset matchMedia listeners
    matchMediaListeners = [];
    // Mock matchMedia
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: vi.fn((query: string) => ({
        matches: false,
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: (_event: string, handler: (e: MediaQueryListEvent) => void) => {
          matchMediaListeners.push(handler);
        },
        removeEventListener: (_event: string, handler: (e: MediaQueryListEvent) => void) => {
          matchMediaListeners = matchMediaListeners.filter((h) => h !== handler);
        },
        dispatchEvent: vi.fn(),
      })),
    });
  });

  it('defaults to light mode when system prefers light', () => {
    const { result } = renderHook(() => useDarkMode());
    expect(result.current.isDark).toBe(false);
  });

  it('defaults to dark mode when system prefers dark', () => {
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: vi.fn((query: string) => ({
        matches: true,
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      })),
    });
    const { result } = renderHook(() => useDarkMode());
    expect(result.current.isDark).toBe(true);
  });

  it('reads stored preference from localStorage (true)', () => {
    localStorage.setItem(STORAGE_KEY, 'true');
    const { result } = renderHook(() => useDarkMode());
    expect(result.current.isDark).toBe(true);
  });

  it('reads stored preference from localStorage (false)', () => {
    localStorage.setItem(STORAGE_KEY, 'false');
    // Even if system prefers dark, stored false wins
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: vi.fn((query: string) => ({
        matches: true,
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      })),
    });
    const { result } = renderHook(() => useDarkMode());
    expect(result.current.isDark).toBe(false);
  });

  it('toggles isDark from false to true', () => {
    const { result } = renderHook(() => useDarkMode());
    expect(result.current.isDark).toBe(false);
    act(() => {
      result.current.toggle();
    });
    expect(result.current.isDark).toBe(true);
  });

  it('toggles isDark from true to false', () => {
    localStorage.setItem(STORAGE_KEY, 'true');
    const { result } = renderHook(() => useDarkMode());
    expect(result.current.isDark).toBe(true);
    act(() => {
      result.current.toggle();
    });
    expect(result.current.isDark).toBe(false);
  });

  it('persists toggle to localStorage', () => {
    const { result } = renderHook(() => useDarkMode());
    act(() => {
      result.current.toggle();
    });
    expect(localStorage.getItem(STORAGE_KEY)).toBe('true');
    act(() => {
      result.current.toggle();
    });
    expect(localStorage.getItem(STORAGE_KEY)).toBe('false');
  });

  it('adds dark class to documentElement when dark', () => {
    const { result } = renderHook(() => useDarkMode());
    act(() => {
      result.current.toggle();
    });
    expect(document.documentElement.classList.contains('dark')).toBe(true);
  });

  it('removes dark class from documentElement when light', () => {
    localStorage.setItem(STORAGE_KEY, 'true');
    const { result } = renderHook(() => useDarkMode());
    expect(document.documentElement.classList.contains('dark')).toBe(true);
    act(() => {
      result.current.toggle();
    });
    expect(document.documentElement.classList.contains('dark')).toBe(false);
  });

  it('returns a stable toggle function reference', () => {
    const { result, rerender } = renderHook(() => useDarkMode());
    const firstToggle = result.current.toggle;
    rerender();
    expect(result.current.toggle).toBe(firstToggle);
  });
});
