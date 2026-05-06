'use client';

import { useTranslations } from 'next-intl';
import { Building2, Users, Package, CheckCircle } from 'lucide-react';

const icons = [Building2, Users, Package, CheckCircle];
const keys = ['years', 'clients', 'products', 'projects'] as const;
const valueKeys = ['years_value', 'clients_value', 'products_value', 'projects_value'] as const;

export default function StatsSection() {
  const t = useTranslations('home.stats');

  return (
    <section className="py-16 bg-industrial-800/50 border-y border-industrial-700/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {keys.map((key, i) => {
            const Icon = icons[i];
            return (
              <div key={key} className="text-center">
                <Icon size={28} className="text-accent-cyan mx-auto mb-3" />
                <div className="text-3xl sm:text-4xl font-bold text-white mb-1">
                  {t(valueKeys[i])}
                </div>
                <div className="text-industrial-400 text-sm">{t(key)}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
