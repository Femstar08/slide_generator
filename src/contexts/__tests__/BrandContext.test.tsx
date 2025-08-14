import React from 'react';
import { render, screen, act, waitFor } from '@testing-library/react';
import { renderHook } from '@testing-library/react';
import { vi, describe, it, expect, beforeEach } from 'vitest';
import { 
  BrandProvider, 
  useBrand, 
  useSelectedBrand, 
  useAvailableBrands,
  useBrandSelectionRequired,
  BrandContext,
  type BrandContextState 
} from '../BrandContext';
import { BrandKit } from '@/types/brand';
import * as brandStorage from '@/lib/brand-storage';

// Mock the brand storage module
vi.mock('@/lib/brand-storage', () => ({
  loadBrandKits: vi.fn(),
  loadBrandKit: vi.fn(),
}));

const mockLoadBrandKits = vi.mocked(brandStorage.loadBrandKits);
const mockLoadBrandKit = vi.mocked(brandStorage.loadBrandKit);

// Sample brand kits for testing
const sampleBrandKit1: BrandKit = {
  id: 'brand-1',
  displayName: 'Brand One',
  fonts: {
    heading: 'Arial, sans-serif',
    body: 'Arial, sans-serif',
    mono: 'Courier, monospace'
  },
  colors: {
    primary: '#ff0000',
    secondary: '#00ff00',
    accent: '#0000ff',
    background: '#ffffff',
    muted: '#f0f0f0'
  },
  logos: {
    dark: '/logos/brand1-dark.svg',
    light: '/logos/brand1-light.svg'
  },
  spacing: {
    small: 8,
    medium: 16,
    large: 24
  },
  chartSeriesPalette: ['#ff0000', '#00ff00', '#0000ff']
};

const sampleBrandKit2: BrandKit = {
  id: 'brand-2',
  displayName: 'Brand Two',
  fonts: {
    heading: 'Helvetica, sans-serif',
    body: 'Helvetica, sans-serif',
    mono: 'Monaco, monospace'
  },
  colors: {
    primary: '#333333',
    secondary: '#666666',
    accent: '#999999',
    background: '#ffffff',
    muted: '#f5f5f5'
  },
  logos: {
    dark: '/logos/brand2-dark.svg',
    light: '/logos/brand2-light.svg'
  },
  spacing: {
    small: 4,
    medium: 12,
    large: 20
  },
  chartSeriesPalette: ['#333333', '#666666', '#999999']
};

// Test component that uses the brand context
function TestComponent() {
  const { state, selectBrand, clearSelection, refreshBrands, isValidSelection } = useBrand();
  
  return (
    <div>
      <div data-testid="loading">{state.isLoading ? 'loading' : 'not-loading'}</div>
      <div data-testid="error">{state.error || 'no-error'}</div>
      <div data-testid="selected-brand">{state.selectedBrand?.id || 'none'}</div>
      <div data-testid="available-brands-count">{state.availableBrands.length}</div>
      <div data-testid="is-valid-selection">{isValidSelection() ? 'valid' : 'invalid'}</div>
      <button onClick={() => selectBrand('brand-1')} data-testid="select-brand-1">
        Select Brand 1
      </button>
      <button onClick={() => selectBrand('brand-2')} data-testid="select-brand-2">
        Select Brand 2
      </button>
      <button onClick={clearSelection} data-testid="clear-selection">
        Clear Selection
      </button>
      <button onClick={refreshBrands} data-testid="refresh-brands">
        Refresh Brands
      </button>
    </div>
  );
}

describe('BrandContext', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockLoadBrandKits.mockResolvedValue([sampleBrandKit1, sampleBrandKit2]);
    mockLoadBrandKit.mockImplementation((id: string) => {
      if (id === 'brand-1') return Promise.resolve(sampleBrandKit1);
      if (id === 'brand-2') return Promise.resolve(sampleBrandKit2);
      return Promise.resolve(null);
    });
  });

  describe('BrandProvider', () => {
    it('should provide initial state correctly', async () => {
      render(
        <BrandProvider autoLoadBrands={false}>
          <TestComponent />
        </BrandProvider>
      );

      expect(screen.getByTestId('loading')).toHaveTextContent('not-loading');
      expect(screen.getByTestId('error')).toHaveTextContent('no-error');
      expect(screen.getByTestId('selected-brand')).toHaveTextContent('none');
      expect(screen.getByTestId('available-brands-count')).toHaveTextContent('0');
      expect(screen.getByTestId('is-valid-selection')).toHaveTextContent('invalid');
    });

    it('should auto-load brands on mount when autoLoadBrands is true', async () => {
      render(
        <BrandProvider autoLoadBrands={true}>
          <TestComponent />
        </BrandProvider>
      );

      // Should start loading
      expect(screen.getByTestId('loading')).toHaveTextContent('loading');

      // Wait for brands to load
      await waitFor(() => {
        expect(screen.getByTestId('loading')).toHaveTextContent('not-loading');
      });

      expect(screen.getByTestId('available-brands-count')).toHaveTextContent('2');
      expect(mockLoadBrandKits).toHaveBeenCalledTimes(1);
    });

    it('should not auto-load brands when autoLoadBrands is false', async () => {
      render(
        <BrandProvider autoLoadBrands={false}>
          <TestComponent />
        </BrandProvider>
      );

      // Wait a bit to ensure no loading happens
      await act(async () => {
        await new Promise(resolve => setTimeout(resolve, 100));
      });

      expect(screen.getByTestId('available-brands-count')).toHaveTextContent('0');
      expect(mockLoadBrandKits).not.toHaveBeenCalled();
    });

    it('should select initial brand when initialBrandId is provided', async () => {
      render(
        <BrandProvider initialBrandId="brand-1" autoLoadBrands={true}>
          <TestComponent />
        </BrandProvider>
      );

      // Wait for brands to load and initial selection
      await waitFor(() => {
        expect(screen.getByTestId('selected-brand')).toHaveTextContent('brand-1');
      });

      expect(screen.getByTestId('is-valid-selection')).toHaveTextContent('valid');
    });
  });

  describe('Brand selection functionality', () => {
    it('should select a brand successfully', async () => {
      render(
        <BrandProvider autoLoadBrands={true}>
          <TestComponent />
        </BrandProvider>
      );

      // Wait for brands to load
      await waitFor(() => {
        expect(screen.getByTestId('available-brands-count')).toHaveTextContent('2');
      });

      // Select brand 1
      act(() => {
        screen.getByTestId('select-brand-1').click();
      });

      await waitFor(() => {
        expect(screen.getByTestId('selected-brand')).toHaveTextContent('brand-1');
      });

      expect(screen.getByTestId('is-valid-selection')).toHaveTextContent('valid');
    });

    it('should handle brand selection from available brands', async () => {
      render(
        <BrandProvider autoLoadBrands={true}>
          <TestComponent />
        </BrandProvider>
      );

      // Wait for brands to load
      await waitFor(() => {
        expect(screen.getByTestId('available-brands-count')).toHaveTextContent('2');
      });

      // Select brand 2
      act(() => {
        screen.getByTestId('select-brand-2').click();
      });

      await waitFor(() => {
        expect(screen.getByTestId('selected-brand')).toHaveTextContent('brand-2');
      });

      // Should not call loadBrandKit since brand is already available
      expect(mockLoadBrandKit).not.toHaveBeenCalled();
    });

    it('should load brand directly if not in available brands', async () => {
      // Mock loadBrandKits to return empty array
      mockLoadBrandKits.mockResolvedValue([]);

      render(
        <BrandProvider autoLoadBrands={true}>
          <TestComponent />
        </BrandProvider>
      );

      // Wait for empty brands to load
      await waitFor(() => {
        expect(screen.getByTestId('available-brands-count')).toHaveTextContent('0');
      });

      // Select brand 1 (not in available brands)
      act(() => {
        screen.getByTestId('select-brand-1').click();
      });

      await waitFor(() => {
        expect(screen.getByTestId('selected-brand')).toHaveTextContent('brand-1');
      });

      // Should call loadBrandKit to load the specific brand
      expect(mockLoadBrandKit).toHaveBeenCalledWith('brand-1');
      
      // Should also add the brand to available brands
      expect(screen.getByTestId('available-brands-count')).toHaveTextContent('1');
    });

    it('should handle brand selection error', async () => {
      mockLoadBrandKit.mockResolvedValue(null);

      render(
        <BrandProvider autoLoadBrands={false}>
          <TestComponent />
        </BrandProvider>
      );

      // Try to select non-existent brand
      act(() => {
        screen.getByTestId('select-brand-1').click();
      });

      await waitFor(() => {
        expect(screen.getByTestId('error')).toHaveTextContent('Brand kit with ID "brand-1" not found');
      });

      expect(screen.getByTestId('selected-brand')).toHaveTextContent('none');
      expect(screen.getByTestId('is-valid-selection')).toHaveTextContent('invalid');
    });

    it('should clear brand selection', async () => {
      render(
        <BrandProvider autoLoadBrands={true}>
          <TestComponent />
        </BrandProvider>
      );

      // Wait for brands to load
      await waitFor(() => {
        expect(screen.getByTestId('available-brands-count')).toHaveTextContent('2');
      });

      // Select a brand first
      act(() => {
        screen.getByTestId('select-brand-1').click();
      });

      await waitFor(() => {
        expect(screen.getByTestId('selected-brand')).toHaveTextContent('brand-1');
      });

      // Clear selection
      act(() => {
        screen.getByTestId('clear-selection').click();
      });

      expect(screen.getByTestId('selected-brand')).toHaveTextContent('none');
      expect(screen.getByTestId('is-valid-selection')).toHaveTextContent('invalid');
    });
  });

  describe('Brand refresh functionality', () => {
    it('should refresh brands successfully', async () => {
      render(
        <BrandProvider autoLoadBrands={false}>
          <TestComponent />
        </BrandProvider>
      );

      expect(screen.getByTestId('available-brands-count')).toHaveTextContent('0');

      // Refresh brands
      act(() => {
        screen.getByTestId('refresh-brands').click();
      });

      await waitFor(() => {
        expect(screen.getByTestId('available-brands-count')).toHaveTextContent('2');
      });

      expect(mockLoadBrandKits).toHaveBeenCalledTimes(1);
    });

    it('should handle refresh brands error', async () => {
      mockLoadBrandKits.mockRejectedValue(new Error('Network error'));

      render(
        <BrandProvider autoLoadBrands={false}>
          <TestComponent />
        </BrandProvider>
      );

      // Refresh brands
      act(() => {
        screen.getByTestId('refresh-brands').click();
      });

      await waitFor(() => {
        expect(screen.getByTestId('error')).toHaveTextContent('Network error');
      });

      expect(screen.getByTestId('available-brands-count')).toHaveTextContent('0');
    });
  });

  describe('Custom hooks', () => {
    it('should throw error when useBrand is used outside BrandProvider', () => {
      // Suppress console.error for this test
      const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

      expect(() => {
        renderHook(() => useBrand());
      }).toThrow('useBrand must be used within a BrandProvider');

      consoleSpy.mockRestore();
    });

    it('should provide selected brand through useSelectedBrand hook', async () => {
      const wrapper = ({ children }: { children: React.ReactNode }) => (
        <BrandProvider autoLoadBrands={true} initialBrandId="brand-1">
          {children}
        </BrandProvider>
      );

      const { result } = renderHook(() => useSelectedBrand(), { wrapper });

      await waitFor(() => {
        expect(result.current).toEqual(sampleBrandKit1);
      });
    });

    it('should provide available brands through useAvailableBrands hook', async () => {
      const wrapper = ({ children }: { children: React.ReactNode }) => (
        <BrandProvider autoLoadBrands={true}>
          {children}
        </BrandProvider>
      );

      const { result } = renderHook(() => useAvailableBrands(), { wrapper });

      await waitFor(() => {
        expect(result.current).toEqual([sampleBrandKit1, sampleBrandKit2]);
      });
    });

    it('should indicate brand selection requirement through useBrandSelectionRequired hook', async () => {
      const wrapper = ({ children }: { children: React.ReactNode }) => (
        <BrandProvider autoLoadBrands={true}>
          {children}
        </BrandProvider>
      );

      const { result, rerender } = renderHook(() => {
        const isRequired = useBrandSelectionRequired();
        const brand = useBrand();
        return { isRequired, brand };
      }, { wrapper });

      // Initially should require selection
      expect(result.current.isRequired).toBe(true);

      // Wait for brands to load
      await waitFor(() => {
        expect(result.current.brand.state.availableBrands.length).toBe(2);
      });

      // Select a brand
      act(() => {
        result.current.brand.selectBrand('brand-1');
      });

      // After selecting a brand, should not require selection
      await waitFor(() => {
        expect(result.current.isRequired).toBe(false);
      });
    });
  });

  describe('Loading states', () => {
    it('should show loading state during brand loading', async () => {
      // Mock a delayed response
      mockLoadBrandKits.mockImplementation(() => 
        new Promise(resolve => setTimeout(() => resolve([sampleBrandKit1]), 100))
      );

      render(
        <BrandProvider autoLoadBrands={true}>
          <TestComponent />
        </BrandProvider>
      );

      // Should start loading
      expect(screen.getByTestId('loading')).toHaveTextContent('loading');

      // Wait for loading to complete
      await waitFor(() => {
        expect(screen.getByTestId('loading')).toHaveTextContent('not-loading');
      });
    });

    it('should show loading state during brand selection', async () => {
      // Mock a delayed brand selection
      mockLoadBrandKit.mockImplementation(() => 
        new Promise(resolve => setTimeout(() => resolve(sampleBrandKit1), 100))
      );

      render(
        <BrandProvider autoLoadBrands={false}>
          <TestComponent />
        </BrandProvider>
      );

      // Select brand
      act(() => {
        screen.getByTestId('select-brand-1').click();
      });

      // Should show loading
      expect(screen.getByTestId('loading')).toHaveTextContent('loading');

      // Wait for selection to complete
      await waitFor(() => {
        expect(screen.getByTestId('loading')).toHaveTextContent('not-loading');
      });
    });
  });

  describe('Error handling', () => {
    it('should clear error when starting new operation', async () => {
      // First cause an error
      mockLoadBrandKits.mockRejectedValue(new Error('Initial error'));

      render(
        <BrandProvider autoLoadBrands={true}>
          <TestComponent />
        </BrandProvider>
      );

      await waitFor(() => {
        expect(screen.getByTestId('error')).toHaveTextContent('Initial error');
      });

      // Now mock successful response
      mockLoadBrandKits.mockResolvedValue([sampleBrandKit1]);

      // Refresh brands (should clear error)
      act(() => {
        screen.getByTestId('refresh-brands').click();
      });

      // Error should be cleared when loading starts
      expect(screen.getByTestId('error')).toHaveTextContent('no-error');

      await waitFor(() => {
        expect(screen.getByTestId('available-brands-count')).toHaveTextContent('1');
      });
    });
  });
});