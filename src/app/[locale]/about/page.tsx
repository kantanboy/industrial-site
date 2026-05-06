'use client';

import { useState, useEffect } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { Shield, Lightbulb, Heart, Handshake } from 'lucide-react';
import type { PageContent } from '@/types/page-content';

const valueKeys = ['v1', 'v2', 'v3', 'v4'] as const;
const valueIcons = [Shield, Lightbulb, Heart, Handshake];

export default function AboutPage() {
  const t = useTranslations('about');
  const locale = useLocale();
  const [pageContent, setPageContent] = useState<PageContent>({});

  useEffect(() => {
    fetch('/api/page-content')
      .then(r => r.json()).then(setPageContent).catch(() => {});
  }, []);

  const lang = (locale === 'zh' ? 'zh' : 'en');
  const intro = pageContent.about_intro?.[lang] || t('intro');
  const mission = pageContent.about_mission?.[lang] || t('mission');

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

      {/* Intro */}
      <section className="py-20 bg-luxury-cream">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="luxury-card rounded-2xl p-8 md:p-12 bg-luxury-white">
            <p className="text-luxury-gray text-lg leading-relaxed mb-8 font-light">{intro}</p>
            <div className="border-l-2 border-luxury-gold pl-5 py-1">
              <p className="font-serif text-luxury-gold-dark text-lg italic">{mission}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-luxury-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title text-center mb-4">{t('values.title')}</h2>
          <div className="gold-divider mb-14" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {valueKeys.map((key, i) => {
              const Icon = valueIcons[i];
              return (
                <div key={key} className="text-center p-8 luxury-card rounded-2xl group">
                  <div className="w-14 h-14 mx-auto rounded-xl bg-luxury-cream border border-luxury-border flex items-center justify-center mb-5 group-hover:bg-luxury-gold/10 group-hover:border-luxury-gold/30 transition-all">
                    <Icon size={26} className="text-luxury-gold" />
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-luxury-black mb-3">{t(`values.${key}_title`)}</h3>
                  <p className="text-luxury-gray text-sm leading-relaxed font-light">{t(`values.${key}_desc`)}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-luxury-cream border-t border-luxury-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {[
              { value: '15+', label: locale === 'zh' ? '行业经验(年)' : 'Years of Mastery' },
              { value: '500+', label: locale === 'zh' ? '服务客户' : 'Distinguished Clients' },
              { value: '2000+', label: locale === 'zh' ? '产品种类' : 'Curated Products' },
              { value: '300+', label: locale === 'zh' ? '成功案例' : 'Commissions Done' },
            ].map((stat, i) => (
              <div key={i}>
                <div className="font-serif text-4xl font-bold text-luxury-gold mb-1">{stat.value}</div>
                <div className="text-luxury-gray text-xs tracking-wider uppercase font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
