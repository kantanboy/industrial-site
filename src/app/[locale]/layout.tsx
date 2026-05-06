import { Suspense } from 'react';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';
import type { Metadata } from 'next';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import ChatWidget from '@/components/chat/ChatWidget';
import Tracker from '@/components/analytics/Tracker';
import '../globals.css';

export const metadata: Metadata = {
  title: 'AURUM Industrial — Precision Automation, Refined',
  description: 'Discover premium PLC, HMI, and industrial control systems. Curated Siemens & Mitsubishi automation solutions for discerning manufacturers.',
  keywords: 'premium PLC, luxury industrial automation, Siemens PLC, Mitsubishi automation, HMI solutions, precision control systems',
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  if (!routing.locales.includes(locale as 'zh' | 'en')) {
    notFound();
  }

  const messages = await getMessages();

  return (
    <NextIntlClientProvider messages={messages} locale={locale}>
      <Suspense fallback={null}>
        <Tracker />
      </Suspense>
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <Suspense fallback={null}>
        <ChatWidget />
      </Suspense>
    </NextIntlClientProvider>
  );
}
