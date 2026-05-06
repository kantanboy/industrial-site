'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { useLocale } from 'next-intl';
import { getPageContext } from '@/lib/page-context';

export default function Tracker() {
  const pathname = usePathname();
  const locale = useLocale();
  const sessionIdRef = useRef('');
  const startTimeRef = useRef(Date.now());
  const interactionsRef = useRef({ contactFormOpened: false, chatInitiated: false, chatMessagesCount: 0, productViews: 0 });
  const prevPathRef = useRef('');

  useEffect(() => {
    if (!pathname) return;
    if (prevPathRef.current === pathname) return;
    prevPathRef.current = pathname;

    let sid = sessionStorage.getItem('analytics_session_id');
    if (!sid) {
      sid = 'sess_' + Date.now() + '_' + Math.random().toString(36).slice(2, 8);
      try { sessionStorage.setItem('analytics_session_id', sid); } catch { /* ignore */ }
    }
    sessionIdRef.current = sid;

    const ctx = getPageContext(pathname);
    if (ctx.type === 'products') {
      interactionsRef.current.productViews++;
    }

    fetch('/api/analytics/track', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        sessionId: sessionIdRef.current,
        pageUrl: pathname,
        pageType: ctx.type,
        referrer: typeof document !== 'undefined' ? document.referrer || '' : '',
        locale,
        timestamp: new Date().toISOString(),
      }),
      keepalive: true,
    }).catch(() => {});
  }, [pathname, locale]);

  useEffect(() => {
    const handleBeforeUnload = () => {
      const duration = Math.round((Date.now() - startTimeRef.current) / 1000);
      const payload = {
        sessionId: sessionIdRef.current,
        duration,
        interactions: interactionsRef.current,
      };
      if (navigator.sendBeacon) {
        navigator.sendBeacon('/api/analytics/session-end', JSON.stringify(payload));
      }
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, []);

  return null;
}
