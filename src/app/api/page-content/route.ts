import { NextResponse } from 'next/server';
import { loadPageContent } from '@/lib/page-content-data';

export async function GET() {
  try {
    const content = loadPageContent();
    return NextResponse.json(content);
  } catch {
    return NextResponse.json({});
  }
}
