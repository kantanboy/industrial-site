import { NextRequest, NextResponse } from 'next/server';
import { loadProducts, saveProducts } from '@/lib/product-data';
import { validateAdminToken } from '@/lib/admin-auth';

function checkAuth(request: NextRequest): boolean {
  const authHeader = request.headers.get('authorization');
  const token = authHeader?.startsWith('Bearer ') ? authHeader.slice(7) : null;
  return validateAdminToken(token);
}

export async function GET(request: NextRequest) {
  if (!checkAuth(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const products = loadProducts();
  return NextResponse.json(products);
}

export async function POST(request: NextRequest) {
  if (!checkAuth(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  try {
    const newProduct = await request.json();
    const products = loadProducts();
    newProduct.id = Date.now().toString();
    products.push(newProduct);
    saveProducts(products);
    return NextResponse.json({ success: true, product: newProduct });
  } catch {
    return NextResponse.json({ error: 'Failed to create product' }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  if (!checkAuth(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  try {
    const updated = await request.json();
    const products = loadProducts();
    const index = products.findIndex((p) => p.id === updated.id);
    if (index === -1) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }
    products[index] = updated;
    saveProducts(products);
    return NextResponse.json({ success: true, product: updated });
  } catch {
    return NextResponse.json({ error: 'Failed to update product' }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  if (!checkAuth(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    if (!id) {
      return NextResponse.json({ error: 'Missing product id' }, { status: 400 });
    }
    let products = loadProducts();
    products = products.filter((p) => p.id !== id);
    saveProducts(products);
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: 'Failed to delete product' }, { status: 500 });
  }
}
