'use client';

import { useTranslations, useLocale } from 'next-intl';
import { Building2, Users, Package, CheckCircle } from 'lucide-react';

const statIcons = [Building2, Users, Package, CheckCircle];
const statKeys = ['years', 'clients', 'products', 'projects'] as const;

export default function BrandStory() {
  const t = useTranslations('home.brandStory');
  const locale = useLocale();

  return (
    <section className="py-24 lg:py-32 bg-luxury-white relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute right-0 top-0 w-1/2 h-full bg-luxury-cream hidden lg:block" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          {/* Left - visual element */}
          <div className="relative animate-fade-up">
            <div className="relative z-10 bg-luxury-cream rounded-2xl p-10 lg:p-14 border border-luxury-border">
              <div className="space-y-8">
                {/* Craftsmanship statement */}
                <div>
                  <div className="section-tag mb-4">{t('tag')}</div>
                  <div className="font-serif text-3xl lg:text-4xl font-semibold text-luxury-black leading-tight">
                    Engineering Excellence<br />
                    <span className="text-gold-gradient italic">Since 2008</span>
                  </div>
                </div>

                <div className="w-12 h-px bg-luxury-gold" />

                <p className="text-luxury-gray leading-relaxed font-light">
                  AURUM Industrial was born from a singular conviction: that precision automation is not merely a technical discipline, but an art form.
                </p>

                {/* Location badges */}
                <div className="flex flex-wrap gap-3">
                  <div className="px-4 py-2 rounded-full bg-luxury-white border border-luxury-border text-xs font-medium text-luxury-charcoal">
                    Shanghai · Munich
                  </div>
                  <div className="px-4 py-2 rounded-full bg-luxury-white border border-luxury-border text-xs font-medium text-luxury-charcoal">
                    Est. 2008
                  </div>
                </div>
              </div>
            </div>

            {/* Decorative offset */}
            <div className="absolute -top-3 -right-3 w-full h-full rounded-2xl border border-luxury-gold/20 -z-0" />
          </div>

          {/* Right - story text */}
          <div className="animate-fade-up lg:pl-4" style={{ animationDelay: '0.15s' }}>
            <p className="text-luxury-gray leading-relaxed mb-6 font-light">
              {t('p1')}
            </p>
            <p className="text-luxury-gray leading-relaxed mb-6 font-light">
              {t('p2')}
            </p>
            <p className="font-serif text-xl text-luxury-black italic mb-10">
              We do not sell components. We deliver <span className="text-luxury-gold">certainty</span>.
            </p>

            {/* Stats grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {statKeys.map((key, i) => {
                const Icon = statIcons[i];
                return (
                  <div key={key} className="text-center">
                    <Icon size={22} className="text-luxury-gold mx-auto mb-2" />
                    <div className="font-serif text-2xl font-bold text-luxury-black mb-0.5">
                      {i === 0 ? '15+' : i === 1 ? '500+' : i === 2 ? '2000+' : '300+'}
                    </div>
                    <div className="text-[10px] text-luxury-gray font-medium tracking-wider uppercase">{t(`stats.${key}`)}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
