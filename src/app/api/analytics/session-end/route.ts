import { NextRequest, NextResponse } from 'next/server';
import { loadVisits } from '@/lib/analytics-data';
import { classifyVisitor } from '@/lib/visitor-classifier';
import fs from 'fs';
import path from 'path';

const DATA_FILE = path.join(process.cwd(), 'data', 'visits.json');

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { sessionId, duration, interactions } = body;

    if (!fs.existsSync(DATA_FILE)) {
      return NextResponse.json({ success: true });
    }

    const visits = JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'));
    const sessionVisits = [];
    let pageCount = 0;

    for (let i = visits.length - 1; i >= 0; i--) {
      if (visits[i].sessionId === sessionId) {
        pageCount++;
        visits[i].duration = duration || 0;
        visits[i].visitEnd = new Date().toISOString();
        visits[i].sessionPageCount = pageCount;
        visits[i].interactions = { ...visits[i].interactions, ...interactions };
        if (pageCount === 1) {
          visits[i].bounce = (duration || 0) < 30;
        }
        sessionVisits.unshift(visits[i]);
      }
    }

    const visitorClass = classifyVisitor(sessionVisits);
    for (const v of sessionVisits) {
      const idx = visits.findIndex((x: { id: string }) => x.id === v.id);
      if (idx >= 0) visits[idx].visitorClass = visitorClass;
    }

    fs.writeFileSync(DATA_FILE, JSON.stringify(visits, null, 2), 'utf-8');
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: 'Failed' }, { status: 500 });
  }
}
