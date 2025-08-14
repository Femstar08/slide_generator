import { NextRequest, NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';
import { isBrandKit } from '@/lib/brand-validation';

const BRANDS_DIR = path.join(process.cwd(), 'public', 'brands');

/**
 * GET /api/brands/[id] - Get a specific brand kit
 */
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const filePath = path.join(BRANDS_DIR, `${id}.json`);
    
    try {
      const fileContent = await fs.readFile(filePath, 'utf-8');
      const brandKit = JSON.parse(fileContent);
      
      if (isBrandKit(brandKit)) {
        return NextResponse.json(brandKit);
      } else {
        return NextResponse.json(
          { error: 'Invalid brand kit format' },
          { status: 400 }
        );
      }
    } catch {
      return NextResponse.json(
        { error: 'Brand kit not found' },
        { status: 404 }
      );
    }
  } catch (error) {
    console.error('Error loading brand kit:', error);
    return NextResponse.json(
      { error: 'Failed to load brand kit' },
      { status: 500 }
    );
  }
}

/**
 * DELETE /api/brands/[id] - Delete a specific brand kit
 */
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const filePath = path.join(BRANDS_DIR, `${id}.json`);
    
    try {
      await fs.unlink(filePath);
      return NextResponse.json({ success: true });
    } catch {
      return NextResponse.json(
        { error: 'Brand kit not found' },
        { status: 404 }
      );
    }
  } catch (error) {
    console.error('Error deleting brand kit:', error);
    return NextResponse.json(
      { error: 'Failed to delete brand kit' },
      { status: 500 }
    );
  }
}