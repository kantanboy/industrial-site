import { NextResponse } from 'next/server';
import { loadProducts } from '@/lib/product-data';

export async function GET() {
  try {
    const products = loadProducts();
    return NextResponse.json(products);
  } catch {
    return NextResponse.json({ error: 'Failed to load products' }, { status: 500 });
  }
}
