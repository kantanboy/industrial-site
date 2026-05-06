import type { Visit, VisitInteractions, VisitorClass } from '@/types/analytics';

export function classifyVisitor(visitsInSession: Visit[]): VisitorClass {
  if (!visitsInSession.length) return 'browsing';

  const interactions: VisitInteractions = visitsInSession[visitsInSession.length - 1].interactions || {
    contactFormOpened: false, chatInitiated: false, chatMessagesCount: 0, productViews: 0,
  };

  const pageCount = visitsInSession.length;
  const totalDuration = visitsInSession.reduce((sum, v) => sum + (v.duration || 0), 0);

  if (interactions.contactFormOpened || (interactions.chatInitiated && interactions.chatMessagesCount >= 5)) {
    return 'ready-to-buy';
  }

  if (interactions.chatInitiated || interactions.productViews >= 3 || pageCount >= 5 || totalDuration > 300) {
    return 'interested';
  }

  return 'browsing';
}
