import { NextRequest, NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';
import { BrandKit } from '@/types/brand';
import { validateBrandKit, isBrandKit } from '@/lib/brand-validation';

const BRANDS_DIR = path.join(process.cwd(), 'public', 'brands');

/**
 * GET /api/brands - Get all brand kits
 */
export async function GET() {
  try {
    // Ensure brands directory exists
    try {
      await fs.access(BRANDS_DIR);
    } catch {
      await fs.mkdir(BRANDS_DIR, { recursive: true });
      return NextResponse.json([]);
    }

    const files = await fs.readdir(BRANDS_DIR);
    const jsonFiles = files.filter(file => file.endsWith('.json'));
    
    const brandKits: BrandKit[] = [];
    
    for (const file of jsonFiles) {
      try {
        const filePath = path.join(BRANDS_DIR, file);
        const fileContent = await fs.readFile(filePath, 'utf-8');
        const brandKit = JSON.parse(fileContent);
        
        if (isBrandKit(brandKit)) {
          brandKits.push(brandKit);
        } else {
          console.warn(`Invalid brand kit format in file: ${file}`);
        }
      } catch (error) {
        console.error(`Error reading brand kit file ${file}:`, error);
      }
    }
    
    return NextResponse.json(brandKits);
  } catch (error) {
    console.error('Error loading brand kits:', error);
    return NextResponse.json(
      { error: 'Failed to load brand kits' },
      { status: 500 }
    );
  }
}

/**
 * POST /api/brands - Create or update a brand kit
 */
export async function POST(request: NextRequest) {
  try {
    const brandKit = await request.json();
    
    const validation = validateBrandKit(brandKit);
    if (!validation.isValid) {
      return NextResponse.json(
        { 
          error: 'Invalid brand kit format',
          details: validation.errors
        },
        { status: 400 }
      );
    }
    
    // Ensure brands directory exists
    await fs.mkdir(BRANDS_DIR, { recursive: true });
    
    const filePath = path.join(BRANDS_DIR, `${brandKit.id}.json`);
    await fs.writeFile(filePath, JSON.stringify(brandKit, null, 2));
    
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error saving brand kit:', error);
    return NextResponse.json(
      { error: 'Failed to save brand kit' },
      { status: 500 }
    );
  }
}