'use client';

import Link from 'next/link';
import { useTranslations, useLocale } from 'next-intl';
import { ArrowRight } from 'lucide-react';

export default function CTASection() {
  const t = useTranslations('home.cta');
  const locale = useLocale();

  return (
    <section className="py-24 lg:py-32 bg-luxury-cream relative overflow-hidden">
      {/* Gold accent */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-luxury-gold/30 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-luxury-gold/20 to-transparent" />

      {/* Subtle background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-luxury-gold/[0.02] rounded-full blur-3xl" />

      <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span className="section-tag">{locale === 'zh' ? '开始对话' : 'Begin a Conversation'}</span>
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-luxury-black mt-4 mb-6 leading-tight tracking-tight">
          {t('title')}
        </h2>
        <p className="text-luxury-gray text-lg mb-10 max-w-lg mx-auto font-light leading-relaxed">
          {t('subtitle')}
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            href={`/${locale}/contact`}
            className="btn-gold inline-flex items-center gap-2.5 px-10 py-4 rounded text-sm tracking-wider"
          >
            {t('button')}
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
