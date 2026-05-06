'use client';

import Link from 'next/link';
import { useTranslations, useLocale } from 'next-intl';
import { Cpu, Monitor, Cog, Zap, ScanEye } from 'lucide-react';

const icons = [Cpu, Monitor, Cog, Zap, ScanEye];
const categoryKeys = ['plc', 'hmi', 'siemens', 'mitsubishi', 'ai-vision'] as const;

export default function ProductCategories() {
  const t = useTranslations('home.categories');
  const locale = useLocale();

  return (
    <section className="py-24 lg:py-32 bg-luxury-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 lg:mb-20">
          <span className="section-tag">{locale === 'zh' ? '产品系列' : 'The Collection'}</span>
          <h2 className="section-title mt-3 mb-4">{t('title')}</h2>
          <div className="gold-divider mb-6" />
          <p className="text-luxury-gray text-lg max-w-xl mx-auto font-light">{t('subtitle')}</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-luxury-border overflow-hidden rounded-2xl">
          {categoryKeys.map((key, i) => {
            const Icon = icons[i];
            return (
              <Link
                key={key}
                href={`/${locale}/products?cat=${key}`}
                className="group bg-luxury-white p-8 lg:p-10 transition-all duration-500 hover:bg-luxury-cream relative overflow-hidden"
              >
                {/* Gold accent on hover */}
                <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-luxury-gold scale-y-0 group-hover:scale-y-100 transition-transform duration-500 origin-top" />

                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-xl bg-luxury-cream border border-luxury-border flex items-center justify-center mb-6 group-hover:bg-luxury-gold/10 group-hover:border-luxury-gold/30 transition-all duration-500">
                    <Icon size={24} className="text-luxury-gold" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-luxury-black mb-3">{t(`${key}.title`)}</h3>
                  <p className="text-luxury-gray text-sm leading-relaxed font-light">{t(`${key}.desc`)}</p>
                  <div className="mt-6 flex items-center gap-2 text-luxury-gold text-xs font-semibold tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-all duration-500 translate-x-2 group-hover:translate-x-0">
                    {locale === 'zh' ? '探索系列' : 'Explore'} <span>&rarr;</span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
