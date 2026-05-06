'use client';

import { useTranslations } from 'next-intl';
import { Cpu, Monitor, Cog, Zap, ScanEye, Check, Sparkles } from 'lucide-react';

const iconMap: Record<string, React.ElementType> = {
  plc: Cpu,
  hmi: Monitor,
  siemens: Cog,
  mitsubishi: Zap,
  'ai-vision': ScanEye,
};

export interface Product {
  id: string;
  name: string;
  nameZh: string;
  category: string;
  brand: string;
  model: string;
  specs: { label: string; labelZh: string; value: string }[];
  features: string[];
  featuresZh: string[];
  image: string;
  inStock: boolean;
  hot: boolean;
}

interface Props {
  product: Product;
  locale: string;
}

export default function ProductCard({ product, locale }: Props) {
  const t = useTranslations('products');
  const Icon = iconMap[product.category] || Cpu;

  return (
    <div className="luxury-card rounded-2xl overflow-hidden group flex flex-col">
      {/* Image area */}
      <div className="h-48 bg-luxury-cream flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-luxury-pattern" />
        <Icon size={56} className="text-luxury-gold/25 group-hover:text-luxury-gold/40 transition-colors duration-500" />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex gap-2">
          {product.hot && (
            <span className="px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase bg-luxury-gold text-white">
              HOT
            </span>
          )}
        </div>
        <div className="absolute top-3 right-3">
          <span className="px-2.5 py-1 rounded-full text-[10px] font-semibold tracking-wider uppercase bg-luxury-white border border-luxury-border text-luxury-charcoal">
            {product.brand}
          </span>
        </div>
        {product.inStock && (
          <div className="absolute bottom-3 left-3 flex items-center gap-1 text-xs text-emerald-600 font-medium">
            <Check size={12} />
            {locale === 'zh' ? '现货' : 'In Stock'}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-serif text-lg font-semibold text-luxury-black mb-1 group-hover:text-luxury-gold-dark transition-colors">
          {locale === 'zh' ? product.nameZh : product.name}
        </h3>
        <p className="text-xs text-luxury-light mb-4">{product.model}</p>

        <div className="space-y-2 mb-5 flex-1">
          {product.specs.slice(0, 3).map((spec, i) => (
            <div key={i} className="flex justify-between text-xs">
              <span className="text-luxury-light">
                {locale === 'zh' ? spec.labelZh : spec.label}
              </span>
              <span className="text-luxury-charcoal font-medium">{spec.value}</span>
            </div>
          ))}
        </div>

        <div className="flex gap-2 pt-4 border-t border-luxury-border">
          <button className="flex-1 py-2.5 rounded-lg border border-luxury-border text-luxury-gray text-xs font-medium hover:border-luxury-gold/40 hover:text-luxury-black transition-all">
            {t('detail')}
          </button>
          <button className="flex-1 py-2.5 rounded-lg bg-luxury-gold text-white text-xs font-semibold tracking-wider hover:bg-luxury-gold-dark transition-all uppercase">
            {t('inquiry')}
          </button>
        </div>
      </div>
    </div>
  );
}
