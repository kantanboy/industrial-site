import { NextRequest, NextResponse } from 'next/server';
import { getStats } from '@/lib/analytics-data';
import { validateAdminToken } from '@/lib/admin-auth';

export async function GET(request: NextRequest) {
  const authHeader = request.headers.get('authorization');
  const token = authHeader?.startsWith('Bearer ') ? authHeader.slice(7) : null;
  if (!validateAdminToken(token)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  try {
    const stats = getStats();
    return NextResponse.json(stats);
  } catch {
    return NextResponse.json({ error: 'Failed to load stats' }, { status: 500 });
  }
}
