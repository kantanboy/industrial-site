'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { ChevronDown } from 'lucide-react';

export default function FAQ() {
  const t = useTranslations('home.faq');
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const items = ['items.0', 'items.1', 'items.2', 'items.3', 'items.4', 'items.5'] as const;

  return (
    <section className="py-24 lg:py-32 bg-luxury-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 lg:mb-20">
          <span className="section-tag">{t('title')}</span>
          <h2 className="section-title mt-3 mb-4">{t('title')}</h2>
          <div className="gold-divider mb-6" />
          <p className="text-luxury-gray text-lg max-w-xl mx-auto font-light">{t('subtitle')}</p>
        </div>

        <div className="space-y-3">
          {items.map((itemKey, idx) => (
            <div
              key={itemKey}
              className={`border rounded-xl overflow-hidden transition-all duration-500 ${
                openIdx === idx
                  ? 'border-luxury-gold/40 bg-luxury-cream/50 shadow-sm'
                  : 'border-luxury-border bg-luxury-white hover:border-luxury-gold/20'
              }`}
            >
              <button
                onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
                className="w-full flex items-center justify-between px-6 py-5 text-left group"
              >
                <span
                  className={`font-medium text-sm lg:text-base pr-8 transition-colors duration-300 ${
                    openIdx === idx ? 'text-luxury-gold-dark' : 'text-luxury-black group-hover:text-luxury-charcoal'
                  }`}
                >
                  {t(`${itemKey}.q`)}
                </span>
                <ChevronDown
                  size={18}
                  className={`flex-shrink-0 text-luxury-gold transition-transform duration-500 ${
                    openIdx === idx ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <div
                className={`grid transition-all duration-500 ease-in-out ${
                  openIdx === idx ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                }`}
              >
                <div className="overflow-hidden">
                  <div className="px-6 pb-5 text-luxury-gray text-sm leading-relaxed font-light">
                    {t(`${itemKey}.a`)}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
