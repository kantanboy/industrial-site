import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import { dispatchNotification } from '@/lib/notifications/dispatch';

const DATA_FILE = path.join(process.cwd(), 'data', 'inquiries.json');

function ensureDataDir() {
  const dir = path.join(process.cwd(), 'data');
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, JSON.stringify([], null, 2));
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, company, email, phone, subject, message } = body;

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const inquiry = {
      id: Date.now().toString(),
      name,
      company: company || '',
      email,
      phone: phone || '',
      subject: subject || '',
      message,
      createdAt: new Date().toISOString(),
      status: 'new',
    };

    ensureDataDir();
    const data = JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'));
    data.push(inquiry);
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));

    // Fire-and-forget notification dispatch
    dispatchNotification('contact_form', {
      name: inquiry.name,
      company: inquiry.company,
      email: inquiry.email,
      phone: inquiry.phone,
      subject: inquiry.subject,
      message: inquiry.message,
    }).catch(err => console.error('Notification dispatch error:', err));

    return NextResponse.json({ success: true, id: inquiry.id });
  } catch (error) {
    console.error('Contact form error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    ensureDataDir();
    const data = JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'));
    return NextResponse.json(data);
  } catch {
    return NextResponse.json([]);
  }
}
