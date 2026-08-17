import { describe, it, expect } from 'vitest';
import { formatRuntime, formatTVRuntime } from '@/utils/formatters';

describe('Formatter Utilities - Runtime Handling', () => {
  describe('formatRuntime (Movies)', () => {
    it('formats movie minutes into hours and minutes', () => {
      expect(formatRuntime(194)).toBe('3h 14m');
      expect(formatRuntime(120)).toBe('2h');
      expect(formatRuntime(45)).toBe('45m');
    });

    it('returns "Runtime unavailable" for missing or invalid values', () => {
      expect(formatRuntime(null)).toBe('Runtime unavailable');
      expect(formatRuntime(undefined)).toBe('Runtime unavailable');
      expect(formatRuntime(0)).toBe('Runtime unavailable');
      expect(formatRuntime(-10)).toBe('Runtime unavailable');
    });
  });

  describe('formatTVRuntime (TV Shows)', () => {
    it('formats single episode runtime array', () => {
      expect(formatTVRuntime([57])).toBe('57m');
      expect(formatTVRuntime([47])).toBe('47m');
    });

    it('formats first episode runtime from array', () => {
      expect(formatTVRuntime([58, 60])).toBe('58m');
      expect(formatTVRuntime([50, 75])).toBe('50m');
    });

    it('uses fallback runtime number if array is empty', () => {
      expect(formatTVRuntime([], 52)).toBe('52m');
      expect(formatTVRuntime(null, 45)).toBe('45m');
    });

    it('returns "Runtime unavailable" when no runtime data exists', () => {
      expect(formatTVRuntime([])).toBe('Runtime unavailable');
      expect(formatTVRuntime(null)).toBe('Runtime unavailable');
      expect(formatTVRuntime(undefined)).toBe('Runtime unavailable');
    });
  });
});
