import { NextRequest, NextResponse } from 'next/server';
import { dispatchNotification } from '@/lib/notifications/dispatch';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { message, pageUrl } = body;

    dispatchNotification('chat_lead', {
      message: message || '',
      pageUrl: pageUrl || '',
      time: new Date().toISOString(),
    }).catch(err => console.error('Chat lead notification error:', err));

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Lead notify error:', error);
    return NextResponse.json({ error: 'Internal error' }, { status: 500 });
  }
}
