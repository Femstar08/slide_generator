'use client';

import { useState } from 'react';
import { BrandKit } from '@/types/brand';
import { Container, FadeIn } from '@/components';
import BrandManager from '@/components/brand/BrandManager';

export default function BrandManagerPage() {
  const [selectedBrand, setSelectedBrand] = useState<BrandKit | null>(null);

  const handleBrandSelect = (brandKit: BrandKit) => {
    setSelectedBrand(brandKit);
    console.log('Selected brand:', brandKit);
  };

  return (
    <div className="min-h-screen">
      <Container size="xl" className="py-3xl">
        <FadeIn>
          <div className="text-center mb-3xl">
            <h1 className="text-4xl font-bold text-gradient mb-lg">
              Brand Management Interface
            </h1>
            <p className="text-xl text-secondary mb-xl">
              Manage your brand kits with glass-morphism styling and complete CRUD functionality
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={200}>
          <BrandManager
            onBrandSelect={handleBrandSelect}
            selectedBrandId={selectedBrand?.id}
          />
        </FadeIn>

        {selectedBrand && (
          <FadeIn delay={400}>
            <div className="mt-xl p-lg bg-glass rounded-lg border border-glass-border">
              <h3 className="text-lg font-semibold text-primary mb-md">
                Selected Brand: {selectedBrand.displayName}
              </h3>
              <pre className="text-sm text-secondary bg-surface rounded p-md overflow-auto">
                {JSON.stringify(selectedBrand, null, 2)}
              </pre>
            </div>
          </FadeIn>
        )}
      </Container>
    </div>
  );
}