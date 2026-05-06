'use client';

import { useState, useMemo, useEffect } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { useSearchParams } from 'next/navigation';
import type { Product } from '@/types/product';
import ProductCard from '@/components/products/ProductCard';
import { Search, FilterX } from 'lucide-react';

export default function ProductsPage() {
  const t = useTranslations('products');
  const locale = useLocale();
  const searchParams = useSearchParams();
  const initialCat = searchParams.get('cat') || 'all';

  const [activeCategory, setActiveCategory] = useState(initialCat);
  const [searchTerm, setSearchTerm] = useState('');
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/products')
      .then((res) => res.json())
      .then((data) => {
        setAllProducts(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const filtered = useMemo(() => {
    let result = activeCategory === 'all'
      ? allProducts
      : allProducts.filter((p) => p.category === activeCategory);
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(term) ||
          p.nameZh.includes(term) ||
          p.model.toLowerCase().includes(term) ||
          p.brand.toLowerCase().includes(term)
      );
    }
    return result;
  }, [allProducts, activeCategory, searchTerm]);

  const categories = [
    { key: 'all', label: t('all') },
    { key: 'plc', label: t('plc') },
    { key: 'hmi', label: t('hmi') },
    { key: 'siemens', label: t('siemens') },
    { key: 'mitsubishi', label: t('mitsubishi') },
    { key: 'ai-vision', label: t('ai-vision') },
  ];

  return (
    <>
      {/* Page Header */}
      <section className="bg-luxury-dark border-b border-white/[0.06] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="section-tag">{t('title')}</span>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-white mt-4 mb-4">{t('title')}</h1>
          <div className="gold-divider mb-6" />
          <p className="text-white/40 text-lg max-w-xl mx-auto font-light">{t('subtitle')}</p>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="sticky top-[72px] lg:top-20 z-40 bg-luxury-white/90 backdrop-blur-xl border-b border-luxury-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
            <div className="flex flex-wrap gap-1.5">
              {categories.map((cat) => (
                <button
                  key={cat.key}
                  onClick={() => setActiveCategory(cat.key)}
                  className={`px-4 py-2 rounded-lg text-xs font-semibold tracking-wider uppercase transition-all ${
                    activeCategory === cat.key
                      ? 'bg-luxury-gold text-white'
                      : 'text-luxury-gray hover:text-luxury-black hover:bg-luxury-cream border border-transparent'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-64">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-luxury-light" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder={locale === 'zh' ? '搜索产品...' : 'Search collection...'}
                className="w-full pl-9 pr-4 py-2.5 bg-luxury-cream border border-luxury-border rounded-lg text-sm text-luxury-black placeholder-luxury-light focus:outline-none focus:border-luxury-gold/40 transition-colors"
              />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm('')}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-luxury-light hover:text-luxury-black"
                >
                  <FilterX size={14} />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="py-12 bg-luxury-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="text-center py-20">
              <div className="animate-spin w-8 h-8 border-2 border-luxury-border border-t-luxury-gold rounded-full mx-auto" />
            </div>
          ) : filtered.length > 0 ? (
            <>
              <div className="mb-6 text-luxury-gray text-sm font-light">
                {locale === 'zh'
                  ? `共找到 ${filtered.length} 个产品`
                  : `${filtered.length} pieces in the collection`}
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filtered.map((product) => (
                  <ProductCard key={product.id} product={product} locale={locale} />
                ))}
              </div>
            </>
          ) : (
            <div className="text-center py-20">
              <FilterX size={48} className="mx-auto text-luxury-border mb-4" />
              <p className="text-luxury-gray text-lg font-light">
                {locale === 'zh' ? '未找到匹配的产品' : 'No pieces match your criteria'}
              </p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
