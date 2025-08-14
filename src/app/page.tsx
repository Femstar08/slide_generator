'use client';

import { Button, Card, GlassCard, Container, Grid, Stack, FadeIn } from '@/components';

export default function Home() {
  return (
    <div className="min-h-screen">
      <Container size="xl" className="py-3xl">
        <FadeIn>
          <div className="text-center mb-3xl">
            <h1 className="text-4xl font-bold text-gradient mb-lg">
              Brand Slide Generator
            </h1>
            <p className="text-xl text-secondary mb-xl">
              Create branded PowerPoint presentations with the Modern Gradient Theme
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={200}>
          <GlassCard padding="xl" className="mb-xl">
            <h2 className="text-2xl font-semibold text-primary mb-lg text-center">
              Modern Gradient Theme Design System
            </h2>
            
            <Grid cols={1} gap="xl" responsive={{ md: 2 }}>
              <div>
                <h3 className="font-semibold text-primary mb-md">✅ Foundation Complete</h3>
                <ul className="text-sm text-secondary space-y-2">
                  <li>• CSS Custom Properties & Variables</li>
                  <li>• Glass-morphism Effects</li>
                  <li>• Gradient Color Palette</li>
                  <li>• Shadow & Elevation System</li>
                  <li>• Typography Hierarchy</li>
                  <li>• Spacing System (4px base)</li>
                </ul>
              </div>
              
              <div>
                <h3 className="font-semibold text-primary mb-md">✅ Component Library</h3>
                <ul className="text-sm text-secondary space-y-2">
                  <li>• Button (Primary, Secondary, Danger)</li>
                  <li>• Card & GlassCard Components</li>
                  <li>• Input & Textarea with Glass Effects</li>
                  <li>• Modal with Backdrop Blur</li>
                  <li>• Progress Bar & Loading Spinner</li>
                  <li>• Layout Components (Grid, Stack, Container)</li>
                </ul>
              </div>
            </Grid>
          </GlassCard>
        </FadeIn>

        <FadeIn delay={400}>
          <GlassCard padding="xl" className="mb-xl">
            <h3 className="text-xl font-semibold text-primary mb-lg text-center">
              Component Showcase
            </h3>
            
            <Stack gap="lg">
              {/* Button Examples */}
              <div>
                <h4 className="font-medium text-secondary mb-md">Buttons</h4>
                <Stack direction="row" gap="md" wrap>
                  <Button variant="primary">Primary Button</Button>
                  <Button variant="secondary">Secondary Button</Button>
                  <Button variant="danger">Danger Button</Button>
                  <Button variant="ghost">Ghost Button</Button>
                </Stack>
              </div>

              {/* Card Examples */}
              <div>
                <h4 className="font-medium text-secondary mb-md">Cards</h4>
                <Grid cols={1} gap="md" responsive={{ md: 3 }}>
                  <Card variant="default" padding="md">
                    <h5 className="font-medium text-primary mb-sm">Default Card</h5>
                    <p className="text-sm text-secondary">Standard card with solid background</p>
                  </Card>
                  <GlassCard padding="md">
                    <h5 className="font-medium text-primary mb-sm">Glass Card</h5>
                    <p className="text-sm text-secondary">Glass-morphism with backdrop blur</p>
                  </GlassCard>
                  <Card variant="elevated" padding="md">
                    <h5 className="font-medium text-primary mb-sm">Elevated Card</h5>
                    <p className="text-sm text-secondary">Enhanced shadows with hover lift</p>
                  </Card>
                </Grid>
              </div>

              {/* Typography Examples */}
              <div>
                <h4 className="font-medium text-secondary mb-md">Typography</h4>
                <Stack gap="sm">
                  <h1 className="text-4xl font-bold text-gradient">Heading 1 - Gradient</h1>
                  <h2 className="text-3xl font-semibold text-primary">Heading 2 - Primary</h2>
                  <h3 className="text-2xl font-medium text-secondary">Heading 3 - Secondary</h3>
                  <p className="text-base text-primary">Body text - Primary color</p>
                  <p className="text-sm text-muted">Small text - Muted color</p>
                </Stack>
              </div>
            </Stack>
          </GlassCard>
        </FadeIn>

        <FadeIn delay={600}>
          <div className="text-center">
            <GlassCard padding="lg" glow>
              <h3 className="text-lg font-semibold text-primary mb-md">
                🎉 Design System Ready!
              </h3>
              <p className="text-secondary mb-lg">
                The Modern Gradient Theme design system is now implemented with all core components, 
                utilities, and responsive features ready for the next development phase.
              </p>
              <div className="flex gap-md justify-center">
                <Button variant="primary" size="lg">
                  Continue to Next Task
                </Button>
                <Button 
                  variant="secondary" 
                  size="lg"
                  onClick={() => window.location.href = '/brand-manager'}
                >
                  View Brand Manager
                </Button>
              </div>
            </GlassCard>
          </div>
        </FadeIn>
      </Container>
    </div>
  );
}
