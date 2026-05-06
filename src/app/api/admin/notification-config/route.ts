import { NextRequest, NextResponse } from 'next/server';
import { loadNotificationConfig, saveNotificationConfig } from '@/lib/notification-config-data';
import { validateAdminToken } from '@/lib/admin-auth';

function checkAuth(request: NextRequest): boolean {
  const authHeader = request.headers.get('authorization');
  return validateAdminToken(authHeader?.startsWith('Bearer ') ? authHeader.slice(7) : null);
}

export async function GET(request: NextRequest) {
  if (!checkAuth(request)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  return NextResponse.json(loadNotificationConfig());
}

export async function PUT(request: NextRequest) {
  if (!checkAuth(request)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  try {
    const body = await request.json();
    if (!saveNotificationConfig(body)) {
      return NextResponse.json({ error: 'Failed to save' }, { status: 500 });
    }
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: 'Failed' }, { status: 500 });
  }
}
