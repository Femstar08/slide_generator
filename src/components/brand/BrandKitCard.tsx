'use client';

import React from 'react';
import { BrandKit } from '@/types/brand';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';

export interface BrandKitCardProps {
  brandKit: BrandKit;
  isSelected?: boolean;
  onSelect?: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
  className?: string;
}

const BrandKitCard: React.FC<BrandKitCardProps> = ({
  brandKit,
  isSelected = false,
  onSelect,
  onEdit,
  onDelete,
  className = ''
}) => {
  const handleCardClick = () => {
    if (onSelect) {
      onSelect();
    }
  };

  const handleEditClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onEdit) {
      onEdit();
    }
  };

  const handleDeleteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onDelete) {
      onDelete();
    }
  };

  return (
    <Card
      variant="glass"
      className={`
        relative cursor-pointer transition-all duration-200
        ${isSelected 
          ? 'ring-2 ring-[var(--color-primary)] shadow-[0_0_20px_rgba(99,102,241,0.3)]' 
          : 'hover:shadow-4 hover-lift'
        }
        ${className}
      `}
      onClick={handleCardClick}
    >
      {/* Selection Indicator */}
      {isSelected && (
        <div className="absolute top-3 right-3 w-6 h-6 bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-light)] rounded-full flex items-center justify-center">
          <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
      )}

      {/* Brand Preview */}
      <div className="p-lg">
        {/* Logo Display Area */}
        <div className="h-16 flex items-center justify-center mb-md bg-gradient-to-br from-[var(--glass-surface)] to-transparent rounded-md">
          <div className="text-2xl font-bold bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-light)] bg-clip-text text-transparent">
            {brandKit.displayName.split(' ').map(word => word[0]).join('').slice(0, 3)}
          </div>
        </div>

        {/* Brand Name */}
        <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-2 text-center">
          {brandKit.displayName}
        </h3>

        {/* Color Swatches */}
        <div className="flex justify-center space-x-2 mb-md">
          {Object.entries(brandKit.colors).slice(0, 5).map(([name, color]) => (
            <div
              key={name}
              className="w-6 h-6 rounded-full shadow-1 border border-white/20"
              style={{ backgroundColor: color }}
              title={`${name}: ${color}`}
            />
          ))}
        </div>

        {/* Typography Sample */}
        <div className="text-center mb-md">
          <div 
            className="text-sm font-medium text-[var(--color-text-primary)] mb-1"
            style={{ fontFamily: brandKit.fonts.heading }}
          >
            Heading Font
          </div>
          <div 
            className="text-xs text-[var(--color-text-secondary)]"
            style={{ fontFamily: brandKit.fonts.body }}
          >
            Body text sample
          </div>
        </div>

        {/* Chart Colors Preview */}
        <div className="flex justify-center space-x-1 mb-lg">
          {brandKit.chartSeriesPalette.slice(0, 5).map((color, index) => (
            <div
              key={index}
              className="w-3 h-8 rounded-sm"
              style={{ backgroundColor: color }}
              title={`Chart color ${index + 1}: ${color}`}
            />
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-2">
          <Button
            variant="secondary"
            size="sm"
            fullWidth
            onClick={handleEditClick}
          >
            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
            Edit
          </Button>
          <Button
            variant="danger"
            size="sm"
            onClick={handleDeleteClick}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </Button>
        </div>
      </div>

      {/* Hover Overlay */}
      {onSelect && (
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-primary)]/5 to-[var(--color-primary-light)]/5 opacity-0 hover:opacity-100 transition-opacity rounded-lg pointer-events-none" />
      )}
    </Card>
  );
};

export default BrandKitCard;