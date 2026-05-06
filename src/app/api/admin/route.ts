import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import { validateCredentials, createToken, validateAdminToken } from '@/lib/admin-auth';

const DATA_FILE = path.join(process.cwd(), 'data', 'inquiries.json');

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { action, username, password } = body;

    if (action === 'login') {
      if (validateCredentials(username, password)) {
        const token = createToken();
        return NextResponse.json({ success: true, token });
      }
      return NextResponse.json({ success: false, error: 'Invalid credentials' }, { status: 401 });
    }

    return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
  } catch {
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}

export async function GET(request: NextRequest) {
  const token = request.headers.get('authorization')?.replace('Bearer ', '') || null;
  if (!validateAdminToken(token)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  try {
    if (fs.existsSync(DATA_FILE)) {
      const data = JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'));
      return NextResponse.json(data);
    }
    return NextResponse.json([]);
  } catch {
    return NextResponse.json([]);
  }
}
