'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useTranslations, useLocale } from 'next-intl';
import { ArrowRight, Sparkles, Check } from 'lucide-react';

interface Product {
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

export default function FeaturedProducts() {
  const t = useTranslations('home.featured');
  const locale = useLocale();
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    fetch('/api/products')
      .then(r => r.json())
      .then((data: Product[]) => {
        setProducts(data.filter(p => p.hot || p.inStock).slice(0, 4));
      })
      .catch(() => {});
  }, []);

  if (products.length === 0) return null;

  return (
    <section className="py-24 lg:py-32 bg-luxury-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 lg:mb-20">
          <span className="section-tag">{locale === 'zh' ? '精选产品' : 'Curated Selection'}</span>
          <h2 className="section-title mt-3 mb-4">{t('title')}</h2>
          <div className="gold-divider mb-6" />
          <p className="text-luxury-gray text-lg max-w-xl mx-auto font-light">{t('subtitle')}</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 stagger-children">
          {products.map((product) => (
            <Link
              key={product.id}
              href={`/${locale}/products/${product.id}`}
              className="luxury-card rounded-2xl overflow-hidden group flex flex-col"
            >
              {/* Image placeholder */}
              <div className="relative aspect-[4/3] bg-luxury-warm flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-luxury-gold/5 to-transparent" />
                <div className="text-center p-6">
                  <div className="w-16 h-16 mx-auto mb-3 rounded-full bg-luxury-white border border-luxury-border flex items-center justify-center">
                    <Sparkles size={24} className="text-luxury-gold" />
                  </div>
                  <div className="text-xs text-luxury-gold font-semibold tracking-widest uppercase">{product.brand}</div>
                </div>
                {/* Badges */}
                {product.hot && (
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-luxury-gold text-white text-[10px] font-bold tracking-wider uppercase">
                    {t('hot')}
                  </div>
                )}
                {product.inStock && (
                  <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-emerald-500 text-white text-[10px] font-bold tracking-wider uppercase flex items-center gap-1">
                    <Check size={10} /> {t('inStock')}
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-5 flex flex-col flex-1">
                <div className="text-[10px] text-luxury-gold font-semibold tracking-widest uppercase mb-1">{product.brand}</div>
                <h3 className="font-serif text-lg font-semibold text-luxury-black mb-1 leading-tight group-hover:text-luxury-gold-dark transition-colors">
                  {locale === 'zh' ? product.nameZh || product.name : product.name}
                </h3>
                <p className="text-xs text-luxury-light mb-4">{product.model}</p>

                <div className="space-y-2 mb-5 flex-1">
                  {product.specs.slice(0, 3).map((spec) => (
                    <div key={spec.label} className="flex justify-between text-xs">
                      <span className="text-luxury-light">{locale === 'zh' ? spec.labelZh : spec.label}</span>
                      <span className="text-luxury-charcoal font-medium">{spec.value}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-4 border-t border-luxury-border">
                  <span className="btn-gold inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded text-xs tracking-wider w-full">
                    {t('inquiry')}
                    <ArrowRight size={12} />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-14">
          <Link
            href={`/${locale}/products`}
            className="btn-outline-gold inline-flex items-center gap-2 px-8 py-3.5 rounded text-sm tracking-wider"
          >
            {t('cta')}
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
}
