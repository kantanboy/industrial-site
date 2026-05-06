export type VisitorClass = 'browsing' | 'interested' | 'ready-to-buy';

export interface VisitInteractions {
  contactFormOpened: boolean;
  chatInitiated: boolean;
  chatMessagesCount: number;
  productViews: number;
}

export interface Visit {
  id: string;
  sessionId: string;
  ip: string;
  country: string;
  city: string;
  pageUrl: string;
  pageType: string;
  referrer: string;
  userAgent: string;
  locale: string;
  visitStart: string;
  visitEnd?: string;
  duration?: number;
  bounce?: boolean;
  sessionPageCount?: number;
  interactions: VisitInteractions;
  visitorClass: VisitorClass;
  createdAt: string;
}

export interface AnalyticsStats {
  totalVisits: number;
  uniqueVisitors: number;
  visitsToday: number;
  countryDistribution: Record<string, number>;
  cityDistribution: Record<string, number>;
  topPages: { pageUrl: string; count: number }[];
  averageDuration: number;
  bounceRate: number;
  visitorClassBreakdown: Record<VisitorClass, number>;
  dailyVisits: { date: string; count: number }[];
}
