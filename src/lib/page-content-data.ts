import fs from 'fs';
import path from 'path';
import type { PageContent } from '@/types/page-content';

const DATA_FILE = path.join(process.cwd(), 'data', 'page-content.json');

function ensure() {
  const dir = path.join(process.cwd(), 'data');
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

export function loadPageContent(): PageContent {
  ensure();
  if (fs.existsSync(DATA_FILE)) {
    return JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'));
  }
  return {};
}

export function savePageContent(content: PageContent): boolean {
  try {
    ensure();
    fs.writeFileSync(DATA_FILE, JSON.stringify(content, null, 2), 'utf-8');
    return true;
  } catch { return false; }
}
