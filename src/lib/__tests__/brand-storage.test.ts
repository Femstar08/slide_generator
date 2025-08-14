import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import {
  createSampleBrandKit,
  validateBrandKit,
  isBrandKit
} from '../brand-storage';
import { BrandKit } from '@/types/brand';

// Mock fetch for client-side tests
const mockFetch = vi.fn();
global.fetch = mockFetch;

describe('Brand Storage Utilities', () => {
  const mockBrandKit: BrandKit = {
    id: 'test-brand',
    displayName: 'Test Brand',
    fonts: {
      heading: 'Arial, sans-serif',
      body: 'Georgia, serif',
      mono: 'Monaco, monospace'
    },
    colors: {
      primary: '#3b82f6',
      secondary: '#64748b',
      accent: '#10b981',
      background: '#ffffff',
      muted: '#f8fafc'
    },
    logos: {
      dark: '/logos/test-dark.svg',
      light: '/logos/test-light.svg'
    },
    spacing: {
      small: 8,
      medium: 16,
      large: 24
    },
    chartSeriesPalette: ['#3b82f6', '#10b981', '#f59e0b']
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe('createSampleBrandKit', () => {
    it('should create a valid sample brand kit', async () => {
      const sampleKit = await createSampleBrandKit();

      expect(sampleKit.id).toBe('sample-corporate');
      expect(sampleKit.displayName).toBe('Sample Corporate Brand');
      expect(sampleKit.fonts).toBeDefined();
      expect(sampleKit.colors).toBeDefined();
      expect(sampleKit.logos).toBeDefined();
      expect(sampleKit.spacing).toBeDefined();
      expect(sampleKit.chartSeriesPalette).toBeDefined();
    });

    it('should create a brand kit that passes validation', async () => {
      const sampleKit = await createSampleBrandKit();
      expect(isBrandKit(sampleKit)).toBe(true);
    });
  });

  describe('validation integration', () => {
    it('should validate a correct brand kit', () => {
      const result = validateBrandKit(mockBrandKit);
      expect(result.isValid).toBe(true);
      expect(result.errors).toHaveLength(0);
    });

    it('should reject invalid brand kit', () => {
      const invalidBrandKit = { id: '', displayName: '' };
      const result = validateBrandKit(invalidBrandKit);
      expect(result.isValid).toBe(false);
      expect(result.errors.length).toBeGreaterThan(0);
    });

    it('should use type guard correctly', () => {
      expect(isBrandKit(mockBrandKit)).toBe(true);
      expect(isBrandKit({ id: 'test' })).toBe(false);
      expect(isBrandKit(null)).toBe(false);
      expect(isBrandKit(undefined)).toBe(false);
    });
  });
});