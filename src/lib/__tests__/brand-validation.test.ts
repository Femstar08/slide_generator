import { describe, it, expect } from 'vitest';
import {
  isValidColor,
  isValidFont,
  isValidSpacing,
  isValidFilePath,
  validateBrandFonts,
  validateBrandColors,
  validateBrandLogos,
  validateBrandSpacing,
  validateChartSeriesPalette,
  validateBrandKit,
  isBrandKit,
  createDefaultBrandKit
} from '../brand-validation';
import { BrandKit } from '@/types/brand';

describe('Brand Validation Utilities', () => {
  describe('isValidColor', () => {
    it('should validate hex colors', () => {
      expect(isValidColor('#ffffff')).toBe(true);
      expect(isValidColor('#000')).toBe(true);
      expect(isValidColor('#123ABC')).toBe(true);
      expect(isValidColor('#gggggg')).toBe(false);
      expect(isValidColor('#12345')).toBe(false);
      expect(isValidColor('ffffff')).toBe(false);
    });

    it('should validate rgb/rgba colors', () => {
      expect(isValidColor('rgb(255, 255, 255)')).toBe(true);
      expect(isValidColor('rgba(255, 255, 255, 0.5)')).toBe(true);
      expect(isValidColor('rgb(300, 255, 255)')).toBe(true); // Values are not range-checked
      expect(isValidColor('rgb(255, 255)')).toBe(false);
    });

    it('should validate hsl/hsla colors', () => {
      expect(isValidColor('hsl(360, 100%, 50%)')).toBe(true);
      expect(isValidColor('hsla(360, 100%, 50%, 0.5)')).toBe(true);
      expect(isValidColor('hsl(360, 100%)')).toBe(false);
    });

    it('should validate named colors', () => {
      expect(isValidColor('red')).toBe(true);
      expect(isValidColor('blue')).toBe(true);
      expect(isValidColor('transparent')).toBe(true);
      expect(isValidColor('invalidcolor')).toBe(false);
    });

    it('should reject non-string values', () => {
      expect(isValidColor(123 as unknown as string)).toBe(false);
      expect(isValidColor(null as unknown as string)).toBe(false);
      expect(isValidColor(undefined as unknown as string)).toBe(false);
    });
  });

  describe('isValidFont', () => {
    it('should validate font family strings', () => {
      expect(isValidFont('Arial')).toBe(true);
      expect(isValidFont('system-ui, sans-serif')).toBe(true);
      expect(isValidFont('"Times New Roman", serif')).toBe(true);
    });

    it('should reject invalid font strings', () => {
      expect(isValidFont('')).toBe(false);
      expect(isValidFont('   ')).toBe(false);
      expect(isValidFont('font<script>')).toBe(false);
      expect(isValidFont('font{color:red}')).toBe(false);
    });

    it('should reject non-string values', () => {
      expect(isValidFont(123 as unknown as string)).toBe(false);
      expect(isValidFont(null as unknown as string)).toBe(false);
    });
  });

  describe('isValidSpacing', () => {
    it('should validate positive numbers', () => {
      expect(isValidSpacing(0)).toBe(true);
      expect(isValidSpacing(16)).toBe(true);
      expect(isValidSpacing(100.5)).toBe(true);
    });

    it('should reject invalid spacing values', () => {
      expect(isValidSpacing(-1)).toBe(false);
      expect(isValidSpacing(1001)).toBe(false);
      expect(isValidSpacing('16' as unknown as number)).toBe(false);
      expect(isValidSpacing(null as unknown as number)).toBe(false);
    });
  });

  describe('isValidFilePath', () => {
    it('should validate file paths', () => {
      expect(isValidFilePath('/path/to/file.svg')).toBe(true);
      expect(isValidFilePath('./relative/path.png')).toBe(true);
      expect(isValidFilePath('../parent/file.jpg')).toBe(true);
      expect(isValidFilePath('simple-file.gif')).toBe(true);
    });

    it('should reject invalid file paths', () => {
      expect(isValidFilePath('')).toBe(false);
      expect(isValidFilePath('   ')).toBe(false);
      expect(isValidFilePath('file<script>.svg')).toBe(false);
      expect(isValidFilePath('file|pipe.png')).toBe(false);
    });
  });

  describe('validateBrandFonts', () => {
    it('should validate correct font objects', () => {
      const fonts = {
        heading: 'Arial, sans-serif',
        body: 'Georgia, serif',
        mono: 'Monaco, monospace'
      };
      const errors = validateBrandFonts(fonts);
      expect(errors).toHaveLength(0);
    });

    it('should return errors for invalid font objects', () => {
      const fonts = {
        heading: '',
        body: 123 as unknown as string,
        mono: 'Monaco'
      };
      const errors = validateBrandFonts(fonts);
      expect(errors).toHaveLength(2); // heading empty, body not string
      expect(errors[0].field).toBe('fonts.heading');
      expect(errors[1].field).toBe('fonts.body');
    });

    it('should handle non-object input', () => {
      const errors = validateBrandFonts('not an object' as unknown);
      expect(errors).toHaveLength(1);
      expect(errors[0].field).toBe('fonts');
    });
  });

  describe('validateBrandColors', () => {
    it('should validate correct color objects', () => {
      const colors = {
        primary: '#3b82f6',
        secondary: '#64748b',
        accent: '#10b981',
        background: '#ffffff',
        muted: '#f8fafc'
      };
      const errors = validateBrandColors(colors);
      expect(errors).toHaveLength(0);
    });

    it('should return errors for invalid colors', () => {
      const colors = {
        primary: 'invalid-color',
        secondary: '#64748b',
        accent: '',
        background: 123 as unknown as string,
        muted: '#f8fafc'
      };
      const errors = validateBrandColors(colors);
      expect(errors).toHaveLength(3); // primary, accent, background invalid
    });
  });

  describe('validateBrandLogos', () => {
    it('should validate correct logo objects', () => {
      const logos = {
        dark: '/path/to/dark-logo.svg',
        light: '/path/to/light-logo.svg'
      };
      const errors = validateBrandLogos(logos);
      expect(errors).toHaveLength(0);
    });

    it('should return errors for invalid logo paths', () => {
      const logos = {
        dark: '',
        light: 'invalid|path.svg'
      };
      const errors = validateBrandLogos(logos);
      expect(errors).toHaveLength(2);
    });
  });

  describe('validateBrandSpacing', () => {
    it('should validate correct spacing objects', () => {
      const spacing = {
        small: 8,
        medium: 16,
        large: 24
      };
      const errors = validateBrandSpacing(spacing);
      expect(errors).toHaveLength(0);
    });

    it('should return errors for invalid spacing values', () => {
      const spacing = {
        small: -1,
        medium: 'invalid' as unknown as number,
        large: 1001
      };
      const errors = validateBrandSpacing(spacing);
      expect(errors).toHaveLength(3);
    });
  });

  describe('validateChartSeriesPalette', () => {
    it('should validate correct color arrays', () => {
      const palette = ['#3b82f6', '#10b981', '#f59e0b'];
      const errors = validateChartSeriesPalette(palette);
      expect(errors).toHaveLength(0);
    });

    it('should return errors for invalid palettes', () => {
      const palette = ['#3b82f6', 'invalid-color', 123 as unknown as string];
      const errors = validateChartSeriesPalette(palette);
      expect(errors).toHaveLength(2); // invalid-color and 123
    });

    it('should return error for empty array', () => {
      const errors = validateChartSeriesPalette([]);
      expect(errors).toHaveLength(1);
      expect(errors[0].message).toContain('at least one color');
    });

    it('should return error for non-array input', () => {
      const errors = validateChartSeriesPalette('not an array' as unknown);
      expect(errors).toHaveLength(1);
      expect(errors[0].field).toBe('chartSeriesPalette');
    });
  });

  describe('validateBrandKit', () => {
    const validBrandKit: BrandKit = {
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
        dark: '/logos/dark.svg',
        light: '/logos/light.svg'
      },
      spacing: {
        small: 8,
        medium: 16,
        large: 24
      },
      chartSeriesPalette: ['#3b82f6', '#10b981', '#f59e0b']
    };

    it('should validate a complete valid brand kit', () => {
      const result = validateBrandKit(validBrandKit);
      expect(result.isValid).toBe(true);
      expect(result.errors).toHaveLength(0);
    });

    it('should return errors for invalid id', () => {
      const invalidKit = { ...validBrandKit, id: 'Invalid ID!' };
      const result = validateBrandKit(invalidKit);
      expect(result.isValid).toBe(false);
      expect(result.errors.some(e => e.field === 'id')).toBe(true);
    });

    it('should return errors for missing displayName', () => {
      const invalidKit = { ...validBrandKit, displayName: '' };
      const result = validateBrandKit(invalidKit);
      expect(result.isValid).toBe(false);
      expect(result.errors.some(e => e.field === 'displayName')).toBe(true);
    });

    it('should handle non-object input', () => {
      const result = validateBrandKit('not an object' as unknown);
      expect(result.isValid).toBe(false);
      expect(result.errors[0].field).toBe('root');
    });

    it('should accumulate multiple errors', () => {
      const invalidKit = {
        id: '',
        displayName: '',
        fonts: null as unknown,
        colors: null as unknown,
        logos: null as unknown,
        spacing: null as unknown,
        chartSeriesPalette: null as unknown
      };
      const result = validateBrandKit(invalidKit);
      expect(result.isValid).toBe(false);
      expect(result.errors.length).toBeGreaterThan(5);
    });
  });

  describe('isBrandKit', () => {
    it('should return true for valid brand kits', () => {
      const validKit = createDefaultBrandKit();
      expect(isBrandKit(validKit)).toBe(true);
    });

    it('should return false for invalid brand kits', () => {
      const invalidKit = { id: 'test' } as unknown;
      expect(isBrandKit(invalidKit)).toBe(false);
    });
  });

  describe('createDefaultBrandKit', () => {
    it('should create a valid default brand kit', () => {
      const defaultKit = createDefaultBrandKit();
      expect(isBrandKit(defaultKit)).toBe(true);
      expect(defaultKit.id).toBe('default');
      expect(defaultKit.displayName).toBe('Default Brand');
    });

    it('should have all required properties', () => {
      const defaultKit = createDefaultBrandKit();
      expect(defaultKit).toHaveProperty('fonts');
      expect(defaultKit).toHaveProperty('colors');
      expect(defaultKit).toHaveProperty('logos');
      expect(defaultKit).toHaveProperty('spacing');
      expect(defaultKit).toHaveProperty('chartSeriesPalette');
    });
  });
});