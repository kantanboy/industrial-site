'use client';

import { useTranslations } from 'next-intl';
import { Star, Quote } from 'lucide-react';

export default function Testimonials() {
  const t = useTranslations('home.testimonials');
  const items = ['items.0', 'items.1', 'items.2'] as const;

  return (
    <section className="py-24 lg:py-32 bg-luxury-dark text-white relative overflow-hidden">
      {/* Gold accent */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-luxury-gold/50 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-luxury-gold/30 to-transparent" />

      <div className="absolute top-20 right-20 w-64 h-64 bg-luxury-gold/[0.03] rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-20 w-64 h-64 bg-luxury-gold/[0.02] rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 lg:mb-20">
          <span className="section-tag">{t('title')}</span>
          <h2 className="section-title mt-3 mb-4 text-white">{t('title')}</h2>
          <div className="gold-divider mb-6" />
          <p className="text-luxury-light/60 text-lg max-w-xl mx-auto font-light">{t('subtitle')}</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 stagger-children">
          {items.map((itemKey) => (
            <div
              key={itemKey}
              className="bg-white/[0.03] border border-white/[0.08] rounded-2xl p-8 lg:p-10 relative group hover:bg-white/[0.05] hover:border-luxury-gold/30 transition-all duration-500"
            >
              {/* Quote icon */}
              <div className="mb-6">
                <Quote size={32} className="text-luxury-gold/30" />
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} className="text-luxury-gold fill-luxury-gold" />
                ))}
              </div>

              {/* Quote text */}
              <blockquote className="text-white/70 text-sm leading-relaxed mb-8 font-light italic">
                &ldquo;{t(`${itemKey}.quote`)}&rdquo;
              </blockquote>

              {/* Author */}
              <div className="flex items-center gap-4 pt-6 border-t border-white/[0.08]">
                <div className="w-10 h-10 rounded-full bg-luxury-gold/20 flex items-center justify-center text-luxury-gold font-semibold text-sm">
                  {t(`${itemKey}.author`).split(' ').map(n => n[0]).join('').slice(0, 2)}
                </div>
                <div>
                  <div className="text-white text-sm font-semibold">{t(`${itemKey}.author`)}</div>
                  <div className="text-white/40 text-xs font-light">{t(`${itemKey}.role`)}, {t(`${itemKey}.company`)}</div>
                </div>
              </div>

              {/* Hover gold accent line */}
              <div className="absolute bottom-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-luxury-gold/0 to-transparent group-hover:via-luxury-gold/40 transition-all duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
