'use client';

import { useTranslations } from 'next-intl';
import { ShieldCheck, Wrench, Truck, Settings } from 'lucide-react';

const icons = [ShieldCheck, Wrench, Truck, Settings];
const keys = ['f1', 'f2', 'f3', 'f4'] as const;

export default function Features() {
  const t = useTranslations('home.features');

  return (
    <section className="py-20 bg-industrial-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">{t('title')}</h2>
          <p className="text-industrial-300 text-lg max-w-2xl mx-auto">{t('subtitle')}</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {keys.map((key, i) => {
            const Icon = icons[i];
            return (
              <div key={key} className="text-center p-6">
                <div className="w-16 h-16 mx-auto rounded-xl bg-industrial-800/80 border border-industrial-600/30 flex items-center justify-center mb-5">
                  <Icon size={28} className="text-accent-cyan" />
                </div>
                <h3 className="text-white font-semibold text-lg mb-2">{t(`${key}_title`)}</h3>
                <p className="text-industrial-300 text-sm leading-relaxed">{t(`${key}_desc`)}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
