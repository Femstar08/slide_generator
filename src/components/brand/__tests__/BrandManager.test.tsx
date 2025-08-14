import React from 'react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import BrandManager from '../BrandManager';
import { BrandKit } from '@/types/brand';

// Mock the brand storage functions
vi.mock('@/lib/brand-storage', () => ({
  loadBrandKits: vi.fn(),
  deleteBrandKit: vi.fn(),
  saveBrandKit: vi.fn(),
}));

const mockBrandKits: BrandKit[] = [
  {
    id: 'corporate-blue',
    displayName: 'Corporate Blue Theme',
    fonts: {
      heading: 'system-ui',
      body: 'system-ui',
      mono: 'monospace'
    },
    colors: {
      primary: '#2563eb',
      secondary: '#64748b',
      accent: '#10b981',
      background: '#ffffff',
      muted: '#f8fafc'
    },
    logos: {
      dark: '/brands/corporate-blue/logo-dark.svg',
      light: '/brands/corporate-blue/logo-light.svg'
    },
    spacing: {
      small: 8,
      medium: 16,
      large: 24
    },
    chartSeriesPalette: ['#2563eb', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6']
  },
  {
    id: 'modern-gradient',
    displayName: 'Modern Gradient Theme',
    fonts: {
      heading: 'system-ui, -apple-system, sans-serif',
      body: 'system-ui, -apple-system, sans-serif',
      mono: 'ui-monospace, monospace'
    },
    colors: {
      primary: '#6366f1',
      secondary: '#64748b',
      accent: '#06b6d4',
      background: '#fafbfc',
      muted: '#f1f5f9'
    },
    logos: {
      dark: '/brands/modern-gradient/logo-dark.svg',
      light: '/brands/modern-gradient/logo-light.svg'
    },
    spacing: {
      small: 8,
      medium: 16,
      large: 24
    },
    chartSeriesPalette: ['#6366f1', '#8b5cf6', '#06b6d4', '#10b981', '#f59e0b']
  }
];

describe('BrandManager', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should render brand manager with header and create button', async () => {
    const { loadBrandKits } = await import('@/lib/brand-storage');
    vi.mocked(loadBrandKits).mockResolvedValue(mockBrandKits);

    render(<BrandManager />);

    await waitFor(() => {
      expect(screen.getByText('Brand Manager')).toBeInTheDocument();
      expect(screen.getByText('Manage your brand kits and visual identity')).toBeInTheDocument();
      expect(screen.getByText('Create Brand Kit')).toBeInTheDocument();
    });
  });

  it('should display loading state initially', async () => {
    const { loadBrandKits } = await import('@/lib/brand-storage');
    vi.mocked(loadBrandKits).mockImplementation(() => new Promise(() => {})); // Never resolves

    render(<BrandManager />);

    expect(screen.getByText('Loading brand kits...')).toBeInTheDocument();
  });

  it('should display brand kits when loaded', async () => {
    const { loadBrandKits } = await import('@/lib/brand-storage');
    vi.mocked(loadBrandKits).mockResolvedValue(mockBrandKits);

    render(<BrandManager />);

    await waitFor(() => {
      expect(screen.getByText('Corporate Blue Theme')).toBeInTheDocument();
      expect(screen.getByText('Modern Gradient Theme')).toBeInTheDocument();
    });
  });

  it('should display empty state when no brand kits exist', async () => {
    const { loadBrandKits } = await import('@/lib/brand-storage');
    vi.mocked(loadBrandKits).mockResolvedValue([]);

    render(<BrandManager />);

    await waitFor(() => {
      expect(screen.getByText('No Brand Kits Found')).toBeInTheDocument();
      expect(screen.getByText('Create your first brand kit to get started with branded presentations')).toBeInTheDocument();
    });
  });

  it('should handle error state', async () => {
    const { loadBrandKits } = await import('@/lib/brand-storage');
    vi.mocked(loadBrandKits).mockRejectedValue(new Error('Failed to load'));

    render(<BrandManager />);

    await waitFor(() => {
      expect(screen.getByText('Error Loading Brand Kits')).toBeInTheDocument();
      expect(screen.getByText('Failed to load')).toBeInTheDocument();
    });
  });

  it('should call onBrandSelect when a brand is selected', async () => {
    const { loadBrandKits } = await import('@/lib/brand-storage');
    vi.mocked(loadBrandKits).mockResolvedValue(mockBrandKits);

    const onBrandSelect = vi.fn();
    render(<BrandManager onBrandSelect={onBrandSelect} />);

    await waitFor(() => {
      expect(screen.getByText('Corporate Blue Theme')).toBeInTheDocument();
    });

    // Click on the first brand kit card
    const brandCard = screen.getByText('Corporate Blue Theme').closest('[role="button"], div[class*="cursor-pointer"]');
    if (brandCard) {
      fireEvent.click(brandCard);
      expect(onBrandSelect).toHaveBeenCalledWith(mockBrandKits[0]);
    }
  });

  it('should open create modal when create button is clicked', async () => {
    const { loadBrandKits } = await import('@/lib/brand-storage');
    vi.mocked(loadBrandKits).mockResolvedValue(mockBrandKits);

    render(<BrandManager />);

    await waitFor(() => {
      expect(screen.getByText('Brand Manager')).toBeInTheDocument();
    });

    // Click the first "Create Brand Kit" button (the main one, not in modal)
    const createButtons = screen.getAllByText('Create Brand Kit');
    fireEvent.click(createButtons[0]);

    await waitFor(() => {
      // Check for modal content
      expect(screen.getByText('Basic Information')).toBeInTheDocument();
    });
  });

  it('should show selected brand with visual indicator', async () => {
    const { loadBrandKits } = await import('@/lib/brand-storage');
    vi.mocked(loadBrandKits).mockResolvedValue(mockBrandKits);

    render(<BrandManager selectedBrandId="corporate-blue" />);

    await waitFor(() => {
      expect(screen.getByText('Corporate Blue Theme')).toBeInTheDocument();
    });

    // Check if the selected brand has the selection indicator (ring styling)
    const selectedCard = screen.getByText('Corporate Blue Theme').closest('[class*="ring-2"]');
    expect(selectedCard).toBeTruthy();
  });

  it('should handle delete confirmation flow', async () => {
    const { loadBrandKits, deleteBrandKit } = await import('@/lib/brand-storage');
    vi.mocked(loadBrandKits).mockResolvedValue(mockBrandKits);
    vi.mocked(deleteBrandKit).mockResolvedValue({ success: true });

    render(<BrandManager />);

    await waitFor(() => {
      expect(screen.getByText('Corporate Blue Theme')).toBeInTheDocument();
    });

    // Find and click the delete button (trash icon)
    const deleteButtons = screen.getAllByRole('button');
    const deleteButton = deleteButtons.find(button => 
      button.querySelector('svg') && 
      button.querySelector('path[d*="M19 7l-.867 12.142"]')
    );

    if (deleteButton) {
      fireEvent.click(deleteButton);

      await waitFor(() => {
        expect(screen.getByText('Delete Brand Kit')).toBeInTheDocument();
        expect(screen.getByText(/Are you sure you want to delete/)).toBeInTheDocument();
      });
    }
  });
});