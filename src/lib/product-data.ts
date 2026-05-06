import fs from 'fs';
import path from 'path';
import type { Product } from '@/types/product';

const DATA_FILE = path.join(process.cwd(), 'data', 'products.json');

function ensureDataDir() {
  const dir = path.join(process.cwd(), 'data');
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

export function loadProducts(): Product[] {
  try {
    ensureDataDir();
    if (fs.existsSync(DATA_FILE)) {
      return JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'));
    }
    return [];
  } catch {
    return [];
  }
}

export function saveProducts(products: Product[]): boolean {
  try {
    ensureDataDir();
    fs.writeFileSync(DATA_FILE, JSON.stringify(products, null, 2), 'utf-8');
    return true;
  } catch {
    return false;
  }
}

export function getProductsByCategory(category: string): Product[] {
  const all = loadProducts();
  if (!category || category === 'all') return all;
  return all.filter((p) => p.category === category);
}

export function getHotProducts(): Product[] {
  return loadProducts().filter((p) => p.hot);
}
