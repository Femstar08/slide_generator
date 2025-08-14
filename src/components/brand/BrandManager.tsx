'use client';

import React, { useState, useEffect } from 'react';
import { BrandKit } from '@/types/brand';
import { loadBrandKits, deleteBrandKit } from '@/lib/brand-storage';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Modal from '@/components/ui/Modal';
import BrandKitForm from './BrandKitForm';
import BrandKitCard from './BrandKitCard';
import ConfirmDialog from './ConfirmDialog';

export interface BrandManagerProps {
  onBrandSelect?: (brandKit: BrandKit) => void;
  selectedBrandId?: string;
  className?: string;
}

const BrandManager: React.FC<BrandManagerProps> = ({
  onBrandSelect,
  selectedBrandId,
  className = ''
}) => {
  const [brandKits, setBrandKits] = useState<BrandKit[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // Modal states
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingBrand, setEditingBrand] = useState<BrandKit | null>(null);
  
  // Confirmation dialog state
  const [confirmDialog, setConfirmDialog] = useState<{
    isOpen: boolean;
    title: string;
    message: string;
    onConfirm: () => void;
    brandKit?: BrandKit;
  }>({
    isOpen: false,
    title: '',
    message: '',
    onConfirm: () => {}
  });

  // Load brand kits on component mount
  useEffect(() => {
    loadBrands();
  }, []);

  const loadBrands = async () => {
    try {
      setLoading(true);
      setError(null);
      const brands = await loadBrandKits();
      setBrandKits(brands);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load brand kits');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateBrand = () => {
    setIsCreateModalOpen(true);
  };

  const handleEditBrand = (brandKit: BrandKit) => {
    setEditingBrand(brandKit);
    setIsEditModalOpen(true);
  };

  const handleDeleteBrand = (brandKit: BrandKit) => {
    setConfirmDialog({
      isOpen: true,
      title: 'Delete Brand Kit',
      message: `Are you sure you want to delete "${brandKit.displayName}"? This action cannot be undone.`,
      brandKit,
      onConfirm: () => confirmDeleteBrand(brandKit)
    });
  };

  const confirmDeleteBrand = async (brandKit: BrandKit) => {
    try {
      const result = await deleteBrandKit(brandKit.id);
      if (result.success) {
        setBrandKits(prev => prev.filter(b => b.id !== brandKit.id));
        setConfirmDialog(prev => ({ ...prev, isOpen: false }));
      } else {
        setError(result.error || 'Failed to delete brand kit');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete brand kit');
    }
  };

  const handleBrandSaved = (savedBrand: BrandKit) => {
    setBrandKits(prev => {
      const existingIndex = prev.findIndex(b => b.id === savedBrand.id);
      if (existingIndex >= 0) {
        // Update existing brand
        const updated = [...prev];
        updated[existingIndex] = savedBrand;
        return updated;
      } else {
        // Add new brand
        return [...prev, savedBrand];
      }
    });
    
    // Close modals
    setIsCreateModalOpen(false);
    setIsEditModalOpen(false);
    setEditingBrand(null);
  };

  const handleCloseModals = () => {
    setIsCreateModalOpen(false);
    setIsEditModalOpen(false);
    setEditingBrand(null);
  };

  const handleCloseConfirmDialog = () => {
    setConfirmDialog(prev => ({ ...prev, isOpen: false }));
  };

  if (loading) {
    return (
      <Card variant="glass" className={`p-lg ${className}`}>
        <div className="flex items-center justify-center py-xl">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[var(--color-primary)]"></div>
          <span className="ml-3 text-[var(--color-text-secondary)]">Loading brand kits...</span>
        </div>
      </Card>
    );
  }

  if (error) {
    return (
      <Card variant="glass" className={`p-lg ${className}`}>
        <div className="text-center py-xl">
          <div className="text-[var(--color-error)] mb-4">
            <svg className="w-12 h-12 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
            <p className="text-lg font-medium">Error Loading Brand Kits</p>
            <p className="text-sm text-[var(--color-text-muted)] mt-2">{error}</p>
          </div>
          <Button onClick={loadBrands} variant="primary">
            Try Again
          </Button>
        </div>
      </Card>
    );
  }

  return (
    <div className={className}>
      {/* Header */}
      <div className="flex items-center justify-between mb-lg">
        <div>
          <h2 className="text-2xl font-semibold text-[var(--color-text-primary)]">
            Brand Manager
          </h2>
          <p className="text-[var(--color-text-secondary)] mt-1">
            Manage your brand kits and visual identity
          </p>
        </div>
        <Button onClick={handleCreateBrand} variant="primary">
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Create Brand Kit
        </Button>
      </div>

      {/* Brand Kits Grid */}
      {brandKits.length === 0 ? (
        <Card variant="glass" className="p-xl text-center">
          <div className="py-xl">
            <svg className="w-16 h-16 mx-auto text-[var(--color-text-muted)] mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zM21 5a2 2 0 00-2-2h-4a2 2 0 00-2 2v12a4 4 0 004 4h4a2 2 0 002-2V5z" />
            </svg>
            <h3 className="text-lg font-medium text-[var(--color-text-primary)] mb-2">
              No Brand Kits Found
            </h3>
            <p className="text-[var(--color-text-secondary)] mb-6">
              Create your first brand kit to get started with branded presentations
            </p>
            <Button onClick={handleCreateBrand} variant="primary">
              Create Your First Brand Kit
            </Button>
          </div>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg">
          {brandKits.map((brandKit) => (
            <BrandKitCard
              key={brandKit.id}
              brandKit={brandKit}
              isSelected={selectedBrandId === brandKit.id}
              onSelect={() => onBrandSelect?.(brandKit)}
              onEdit={() => handleEditBrand(brandKit)}
              onDelete={() => handleDeleteBrand(brandKit)}
            />
          ))}
        </div>
      )}

      {/* Create Brand Modal */}
      <Modal
        isOpen={isCreateModalOpen}
        onClose={handleCloseModals}
        title="Create Brand Kit"
        size="lg"
      >
        <BrandKitForm
          onSave={handleBrandSaved}
          onCancel={handleCloseModals}
        />
      </Modal>

      {/* Edit Brand Modal */}
      <Modal
        isOpen={isEditModalOpen}
        onClose={handleCloseModals}
        title="Edit Brand Kit"
        size="lg"
      >
        {editingBrand && (
          <BrandKitForm
            initialBrand={editingBrand}
            onSave={handleBrandSaved}
            onCancel={handleCloseModals}
          />
        )}
      </Modal>

      {/* Confirmation Dialog */}
      <ConfirmDialog
        isOpen={confirmDialog.isOpen}
        title={confirmDialog.title}
        message={confirmDialog.message}
        onConfirm={confirmDialog.onConfirm}
        onCancel={handleCloseConfirmDialog}
        variant="danger"
      />
    </div>
  );
};

export default BrandManager;