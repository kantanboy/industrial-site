import { NextRequest, NextResponse } from 'next/server';
import { loadPageContent, savePageContent } from '@/lib/page-content-data';
import { validateAdminToken } from '@/lib/admin-auth';

function checkAuth(request: NextRequest): boolean {
  const authHeader = request.headers.get('authorization');
  return validateAdminToken(authHeader?.startsWith('Bearer ') ? authHeader.slice(7) : null);
}

export async function GET(request: NextRequest) {
  if (!checkAuth(request)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  return NextResponse.json(loadPageContent());
}

export async function PUT(request: NextRequest) {
  if (!checkAuth(request)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  try {
    const body = await request.json();
    const current = loadPageContent();
    const updated = { ...current };
    if (body.sections) {
      for (const [key, value] of Object.entries(body.sections)) {
        updated[key] = value as { en: string; zh: string };
      }
    }
    if (!savePageContent(updated)) {
      return NextResponse.json({ error: 'Failed to save' }, { status: 500 });
    }
    return NextResponse.json({ success: true, sections: body.sections });
  } catch {
    return NextResponse.json({ error: 'Failed to update content' }, { status: 500 });
  }
}
