import pptxgen from 'pptxgenjs';
import { BrandKit } from '@/types/brand';
import { PresentationBlueprint, SlideBlueprint } from '@/types/slide';

/**
 * Generate a PowerPoint presentation from a blueprint and brand kit
 */
export async function generatePowerPoint(
  blueprint: PresentationBlueprint,
  brand: BrandKit
): Promise<Blob> {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const pptx = new (pptxgen as any)();
  
  // Set presentation properties
  pptx.author = 'Brand Slide Generator';
  pptx.company = 'Brand Slide Generator';
  pptx.title = blueprint.title;
  
  // Generate slides
  for (const slideBlueprint of blueprint.slides) {
    await createSlide(pptx, slideBlueprint, brand);
  }
  
  // Generate and return the PowerPoint file as a blob
  return await pptx.write('blob');
}

/**
 * Create a single slide based on the blueprint and brand
 */
async function createSlide(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  pptx: any,
  slideBlueprint: SlideBlueprint,
  brand: BrandKit
): Promise<void> {
  const slide = pptx.addSlide();
  
  // Apply brand styling based on slide type
  switch (slideBlueprint.type) {
    case 'title':
      await renderTitleSlide(slide, slideBlueprint, brand);
      break;
    case 'kpi-grid':
      await renderKPIGrid(slide, slideBlueprint, brand);
      break;
    case 'timeline':
      await renderTimeline(slide, slideBlueprint, brand);
      break;
    case 'two-column':
      await renderTwoColumn(slide, slideBlueprint, brand);
      break;
    case 'process-flow':
      await renderProcessFlow(slide, slideBlueprint, brand);
      break;
    default:
      console.warn(`Unknown slide type: ${slideBlueprint.type}`);
  }
}

/**
 * Render a title slide
 */
async function renderTitleSlide(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  slide: any,
  slideBlueprint: SlideBlueprint,
  brand: BrandKit
): Promise<void> {
  // Add title
  slide.addText(slideBlueprint.title, {
    x: 1,
    y: 2,
    w: 8,
    h: 2,
    fontSize: 44,
    fontFace: brand.fonts.heading,
    color: brand.colors.primary,
    bold: true,
    align: 'center',
    valign: 'middle'
  });
  
  // Add subtitle if available
  if (slideBlueprint.content?.subtitle) {
    slide.addText(slideBlueprint.content.subtitle, {
      x: 1,
      y: 4.5,
      w: 8,
      h: 1,
      fontSize: 24,
      fontFace: brand.fonts.body,
      color: brand.colors.secondary,
      align: 'center',
      valign: 'middle'
    });
  }
}

/**
 * Render a KPI grid slide (placeholder implementation)
 */
async function renderKPIGrid(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  slide: any,
  slideBlueprint: SlideBlueprint,
  brand: BrandKit
): Promise<void> {
  // Add title
  slide.addText(slideBlueprint.title, {
    x: 0.5,
    y: 0.5,
    w: 9,
    h: 1,
    fontSize: 32,
    fontFace: brand.fonts.heading,
    color: brand.colors.primary,
    bold: true
  });
  
  // Placeholder for KPI grid implementation
  slide.addText('KPI Grid - Implementation pending', {
    x: 1,
    y: 2,
    w: 8,
    h: 4,
    fontSize: 18,
    fontFace: brand.fonts.body,
    color: brand.colors.secondary,
    align: 'center',
    valign: 'middle'
  });
}

/**
 * Render a timeline slide (placeholder implementation)
 */
async function renderTimeline(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  slide: any,
  slideBlueprint: SlideBlueprint,
  brand: BrandKit
): Promise<void> {
  // Add title
  slide.addText(slideBlueprint.title, {
    x: 0.5,
    y: 0.5,
    w: 9,
    h: 1,
    fontSize: 32,
    fontFace: brand.fonts.heading,
    color: brand.colors.primary,
    bold: true
  });
  
  // Placeholder for timeline implementation
  slide.addText('Timeline - Implementation pending', {
    x: 1,
    y: 2,
    w: 8,
    h: 4,
    fontSize: 18,
    fontFace: brand.fonts.body,
    color: brand.colors.secondary,
    align: 'center',
    valign: 'middle'
  });
}

/**
 * Render a two-column slide (placeholder implementation)
 */
async function renderTwoColumn(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  slide: any,
  slideBlueprint: SlideBlueprint,
  brand: BrandKit
): Promise<void> {
  // Add title
  slide.addText(slideBlueprint.title, {
    x: 0.5,
    y: 0.5,
    w: 9,
    h: 1,
    fontSize: 32,
    fontFace: brand.fonts.heading,
    color: brand.colors.primary,
    bold: true
  });
  
  // Placeholder for two-column implementation
  slide.addText('Two Column Layout - Implementation pending', {
    x: 1,
    y: 2,
    w: 8,
    h: 4,
    fontSize: 18,
    fontFace: brand.fonts.body,
    color: brand.colors.secondary,
    align: 'center',
    valign: 'middle'
  });
}

/**
 * Render a process flow slide (placeholder implementation)
 */
async function renderProcessFlow(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  slide: any,
  slideBlueprint: SlideBlueprint,
  brand: BrandKit
): Promise<void> {
  // Add title
  slide.addText(slideBlueprint.title, {
    x: 0.5,
    y: 0.5,
    w: 9,
    h: 1,
    fontSize: 32,
    fontFace: brand.fonts.heading,
    color: brand.colors.primary,
    bold: true
  });
  
  // Placeholder for process flow implementation
  slide.addText('Process Flow - Implementation pending', {
    x: 1,
    y: 2,
    w: 8,
    h: 4,
    fontSize: 18,
    fontFace: brand.fonts.body,
    color: brand.colors.secondary,
    align: 'center',
    valign: 'middle'
  });
}