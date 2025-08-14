'use client';

import React from 'react';
import { BrandProvider, useBrand, useSelectedBrand } from '@/contexts';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

// Example component that uses the brand context
function BrandSelector() {
  const { state, selectBrand, clearSelection, refreshBrands, isValidSelection } = useBrand();
  const selectedBrand = useSelectedBrand();

  return (
    <div className="space-y-6">
      <Card className="p-6">
        <h2 className="text-xl font-semibold mb-4">Brand Selection</h2>
        
        {/* Loading State */}
        {state.isLoading && (
          <div className="text-blue-600">Loading brands...</div>
        )}

        {/* Error State */}
        {state.error && (
          <div className="text-red-600 bg-red-50 p-3 rounded-md">
            Error: {state.error}
          </div>
        )}

        {/* Selected Brand Display */}
        {selectedBrand && (
          <div className="mb-4 p-4 bg-green-50 rounded-md">
            <h3 className="font-medium text-green-800">Selected Brand:</h3>
            <p className="text-green-700">{selectedBrand.displayName}</p>
            <div className="flex gap-2 mt-2">
              {selectedBrand.chartSeriesPalette.slice(0, 5).map((color, index) => (
                <div
                  key={index}
                  className="w-6 h-6 rounded-full border border-gray-300"
                  style={{ backgroundColor: color }}
                  title={color}
                />
              ))}
            </div>
          </div>
        )}

        {/* Available Brands */}
        <div className="mb-4">
          <h3 className="font-medium mb-2">Available Brands ({state.availableBrands.length}):</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {state.availableBrands.map((brand) => (
              <div
                key={brand.id}
                className={`p-3 border rounded-md cursor-pointer transition-colors ${
                  selectedBrand?.id === brand.id
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
                onClick={() => selectBrand(brand.id)}
              >
                <div className="font-medium">{brand.displayName}</div>
                <div className="text-sm text-gray-600">ID: {brand.id}</div>
                <div className="flex gap-1 mt-2">
                  {brand.chartSeriesPalette.slice(0, 3).map((color, index) => (
                    <div
                      key={index}
                      className="w-4 h-4 rounded-full border border-gray-300"
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <Button
            onClick={refreshBrands}
            disabled={state.isLoading}
            variant="outline"
          >
            Refresh Brands
          </Button>
          
          {selectedBrand && (
            <Button
              onClick={clearSelection}
              variant="outline"
            >
              Clear Selection
            </Button>
          )}
        </div>

        {/* Validation Status */}
        <div className="mt-4 text-sm">
          <span className={`font-medium ${isValidSelection() ? 'text-green-600' : 'text-red-600'}`}>
            Selection Status: {isValidSelection() ? 'Valid' : 'Invalid'}
          </span>
        </div>
      </Card>
    </div>
  );
}

// Example of how to use the BrandProvider
export function BrandProviderExample() {
  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Brand Provider Example</h1>
      
      <BrandProvider autoLoadBrands={true}>
        <BrandSelector />
      </BrandProvider>
    </div>
  );
}

// Example of using BrandProvider with initial brand selection
export function BrandProviderWithInitialSelection() {
  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Brand Provider with Initial Selection</h1>
      
      <BrandProvider autoLoadBrands={true} initialBrandId="sample-corporate">
        <BrandSelector />
      </BrandProvider>
    </div>
  );
}

export default BrandProviderExample;