'use client';

import { useState, useEffect } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import Link from 'next/link';
import { Cpu, Droplets, Package, Building2, Zap, Wifi, ArrowRight } from 'lucide-react';
import type { PageContent } from '@/types/page-content';

const solutionKeys = ['s1', 's2', 's3', 's4', 's5', 's6'] as const;
const icons = [Cpu, Droplets, Package, Building2, Zap, Wifi];

export default function SolutionsPage() {
  const t = useTranslations('solutions');
  const locale = useLocale();
  const [pageContent, setPageContent] = useState<PageContent>({});

  useEffect(() => {
    fetch('/api/page-content')
      .then(r => r.json()).then(setPageContent).catch(() => {});
  }, []);

  const lang = (locale === 'zh' ? 'zh' : 'en');

  return (
    <>
      {/* Header */}
      <section className="bg-luxury-dark border-b border-white/[0.06] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="section-tag">{t('title')}</span>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-white mt-4 mb-4">{t('title')}</h1>
          <div className="gold-divider mb-6" />
          <p className="text-white/40 text-lg max-w-xl mx-auto font-light">{t('subtitle')}</p>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="py-20 bg-luxury-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {solutionKeys.map((key, i) => {
              const Icon = icons[i];
              return (
                <div
                  key={key}
                  className="luxury-card rounded-2xl p-8 group relative overflow-hidden"
                >
                  <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-luxury-gold scale-y-0 group-hover:scale-y-100 transition-transform duration-500 origin-top" />
                  <div className="w-14 h-14 rounded-xl bg-luxury-cream border border-luxury-border flex items-center justify-center mb-5 group-hover:bg-luxury-gold/10 group-hover:border-luxury-gold/30 transition-all">
                    <Icon size={26} className="text-luxury-gold" />
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-luxury-black mb-3">{t(`${key}_title`)}</h3>
                  <p className="text-luxury-gray text-sm leading-relaxed mb-5 font-light">{t(`${key}_desc`)}</p>
                  <Link
                    href={`/${locale}/contact`}
                    className="inline-flex items-center gap-1.5 text-luxury-gold text-xs font-semibold tracking-wider uppercase hover:gap-2.5 transition-all"
                  >
                    {locale === 'zh' ? '咨询方案' : 'Inquire'}
                    <ArrowRight size={12} />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-luxury-white relative overflow-hidden border-t border-luxury-border">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-luxury-gold/[0.02] rounded-full blur-3xl" />
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="section-title mb-4">
            {locale === 'zh' ? '需要定制化解决方案？' : 'Need a Bespoke Solution?'}
          </h2>
          <p className="text-luxury-gray text-lg mb-10 max-w-lg mx-auto font-light">
            {locale === 'zh'
              ? '联系我们的工程师团队，为您量身打造最适合的自动化方案'
              : 'Speak with our engineering curators about a configuration tailored to your operation.'}
          </p>
          <Link
            href={`/${locale}/contact`}
            className="btn-gold inline-flex items-center gap-2.5 px-10 py-4 rounded text-sm tracking-wider"
          >
            {locale === 'zh' ? '联系我们' : 'Begin a Conversation'}
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}
