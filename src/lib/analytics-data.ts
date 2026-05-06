import fs from 'fs';
import path from 'path';
import type { Visit, AnalyticsStats, VisitorClass } from '@/types/analytics';

const DATA_FILE = path.join(process.cwd(), 'data', 'visits.json');
const MAX_VISITS = 10000;

function ensure() {
  const dir = path.join(process.cwd(), 'data');
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

export function loadVisits(): Visit[] {
  ensure();
  if (fs.existsSync(DATA_FILE)) {
    return JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'));
  }
  return [];
}

export function saveVisit(visit: Visit): void {
  ensure();
  let visits: Visit[] = [];
  if (fs.existsSync(DATA_FILE)) {
    visits = JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'));
  }
  visits.push(visit);
  if (visits.length > MAX_VISITS) {
    visits = visits.slice(-MAX_VISITS);
  }
  fs.writeFileSync(DATA_FILE, JSON.stringify(visits, null, 2), 'utf-8');
}

export function updateSession(sessionId: string, updates: Partial<Visit>): void {
  ensure();
  if (!fs.existsSync(DATA_FILE)) return;
  const visits: Visit[] = JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'));
  for (let i = visits.length - 1; i >= 0; i--) {
    if (visits[i].sessionId === sessionId) {
      visits[i] = { ...visits[i], ...updates };
    }
  }
  fs.writeFileSync(DATA_FILE, JSON.stringify(visits, null, 2), 'utf-8');
}

export function getStats(): AnalyticsStats {
  const visits = loadVisits();
  const now = new Date();
  const today = now.toISOString().slice(0, 10);
  const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);

  const recentVisits = visits.filter(v => v.createdAt.slice(0, 10) >= thirtyDaysAgo);
  const todayVisits = recentVisits.filter(v => v.createdAt.slice(0, 10) === today);

  const uniqueSessions = new Set(recentVisits.map(v => v.sessionId));

  const countryDist: Record<string, number> = {};
  const cityDist: Record<string, number> = {};
  const pageCount: Record<string, number> = {};
  let totalDuration = 0;
  let durationCount = 0;
  let bounceCount = 0;
  let bouncedTotal = 0;
  const classBreakdown: Record<VisitorClass, number> = { browsing: 0, interested: 0, 'ready-to-buy': 0 };
  const dailyMap: Record<string, number> = {};

  for (const v of recentVisits) {
    countryDist[v.country] = (countryDist[v.country] || 0) + 1;
    if (v.city && v.city !== 'Unknown') cityDist[v.city] = (cityDist[v.city] || 0) + 1;
    pageCount[v.pageUrl] = (pageCount[v.pageUrl] || 0) + 1;
    if (v.duration) { totalDuration += v.duration; durationCount++; }
    if (v.bounce !== undefined) { bouncedTotal++; if (v.bounce) bounceCount++; }
    classBreakdown[v.visitorClass] = (classBreakdown[v.visitorClass] || 0) + 1;
    const day = v.createdAt.slice(0, 10);
    dailyMap[day] = (dailyMap[day] || 0) + 1;
  }

  const topPages = Object.entries(pageCount)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([pageUrl, count]) => ({ pageUrl, count }));

  const dailyVisits = Object.entries(dailyMap)
    .sort((a, b) => a[0].localeCompare(b[0]))
    .map(([date, count]) => ({ date, count }));

  return {
    totalVisits: recentVisits.length,
    uniqueVisitors: uniqueSessions.size,
    visitsToday: todayVisits.length,
    countryDistribution: countryDist,
    cityDistribution: cityDist,
    topPages,
    averageDuration: durationCount > 0 ? Math.round(totalDuration / durationCount) : 0,
    bounceRate: bouncedTotal > 0 ? Math.round((bounceCount / bouncedTotal) * 100) / 100 : 0,
    visitorClassBreakdown: classBreakdown,
    dailyVisits,
  };
}
