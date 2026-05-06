import { NextRequest, NextResponse } from 'next/server';
import { saveVisit } from '@/lib/analytics-data';
import type { Visit } from '@/types/analytics';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { sessionId, pageUrl, pageType, referrer, locale } = body;

    const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim()
      || request.headers.get('x-real-ip')
      || '127.0.0.1';

    let country = 'Unknown';
    let city = 'Unknown';

    try {
      const geoRes = await fetch(`http://ip-api.com/json/${ip}?fields=status,country,city`, { signal: AbortSignal.timeout(3000) });
      if (geoRes.ok) {
        const geo = await geoRes.json();
        if (geo.status === 'success') {
          country = geo.country || 'Unknown';
          city = geo.city || 'Unknown';
        }
      }
    } catch { /* geo lookup failed, use defaults */ }

    const visit: Visit = {
      id: `${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
      sessionId,
      ip,
      country,
      city,
      pageUrl,
      pageType: pageType || 'unknown',
      referrer: referrer || '',
      userAgent: request.headers.get('user-agent') || '',
      locale: locale || 'zh',
      visitStart: new Date().toISOString(),
      interactions: { contactFormOpened: false, chatInitiated: false, chatMessagesCount: 0, productViews: 0 },
      visitorClass: 'browsing',
      createdAt: new Date().toISOString(),
    };

    saveVisit(visit);
    return NextResponse.json({ success: true, visitId: visit.id });
  } catch {
    return NextResponse.json({ error: 'Failed to track visit' }, { status: 500 });
  }
}
