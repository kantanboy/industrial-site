'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useTranslations, useLocale } from 'next-intl';
import { ArrowRight, Sparkles, ShieldCheck, Truck } from 'lucide-react';
import type { PageContent } from '@/types/page-content';

export default function HeroSection() {
  const t = useTranslations('home.hero');
  const locale = useLocale();
  const [pageContent, setPageContent] = useState<PageContent>({});

  useEffect(() => {
    fetch('/api/page-content')
      .then(r => r.json()).then(setPageContent).catch(() => {});
  }, []);

  return (
    <section className="relative min-h-[90vh] flex items-center bg-luxury-cream overflow-hidden">
      {/* Gold accent lines */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-luxury-gold/40 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-luxury-gold/30 to-transparent" />

      {/* Subtle dot pattern */}
      <div className="absolute inset-0 bg-luxury-pattern" />

      {/* Elegant gold glows */}
      <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-luxury-gold/[0.03] rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-0 w-[400px] h-[400px] bg-luxury-gold/[0.02] rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left content */}
          <div className="animate-fade-up">
            <div className="inline-flex items-center gap-2 mb-8">
              <span className="section-tag">AURUM Industrial</span>
              <span className="w-8 h-px bg-luxury-gold/60" />
              <span className="text-xs font-medium text-luxury-gray tracking-widest uppercase">Est. 2008</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-semibold text-luxury-black leading-[1.08] mb-8 tracking-tight">
              Precision Automation,<br />
              <span className="text-gold-gradient italic font-medium">Redefined.</span>
            </h1>

            <p className="text-luxury-gray text-lg leading-relaxed mb-10 max-w-lg font-light">
              Curated industrial control systems for manufacturers who demand nothing less than absolute precision. Experience the art of automation with AURUM.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                href={`/${locale}/products`}
                className="btn-gold inline-flex items-center gap-2 px-8 py-4 rounded text-sm tracking-wider"
              >
                Explore the Collection
                <ArrowRight size={16} />
              </Link>
              <Link
                href={`/${locale}/contact`}
                className="btn-outline-gold inline-flex items-center gap-2 px-8 py-4 rounded text-sm tracking-wider"
              >
                Speak to a Curator
              </Link>
            </div>

            {/* Trust indicators */}
            <div className="flex flex-wrap items-center gap-8 mt-12 pt-8 border-t border-luxury-border">
              <div className="flex items-center gap-2.5">
                <Sparkles size={16} className="text-luxury-gold" />
                <span className="text-xs text-luxury-gray font-medium tracking-wider uppercase">Certified Authentic</span>
              </div>
              <div className="flex items-center gap-2.5">
                <ShieldCheck size={16} className="text-luxury-gold" />
                <span className="text-xs text-luxury-gray font-medium tracking-wider uppercase">Full Warranty</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Truck size={16} className="text-luxury-gold" />
                <span className="text-xs text-luxury-gray font-medium tracking-wider uppercase">Global Delivery</span>
              </div>
            </div>
          </div>

          {/* Right visual */}
          <div className="hidden lg:flex justify-center items-center">
            <div className="relative">
              {/* Hero product card */}
              <div className="w-96 luxury-card rounded-2xl p-8 relative z-10">
                <div className="flex justify-between items-start mb-8">
                  <div>
                    <div className="section-tag text-[10px] mb-1">PLC Controller</div>
                    <div className="font-serif text-2xl font-semibold text-luxury-black">S7-1200</div>
                  </div>
                  <div className="px-3 py-1.5 rounded-full bg-luxury-gold/10 text-luxury-gold text-xs font-semibold tracking-wider border border-luxury-gold/20">
                    SIEMENS
                  </div>
                </div>

                <div className="space-y-4 mb-8">
                  {[
                    ['Processor', 'CPU 1214C DC/DC/DC'],
                    ['I/O Configuration', '14 DI / 10 DO'],
                    ['Program Memory', '100 KB'],
                    ['Interface', 'PROFINET'],
                  ].map(([label, value]) => (
                    <div key={label} className="flex justify-between items-center">
                      <span className="text-xs text-luxury-gray font-medium tracking-wider uppercase">{label}</span>
                      <span className="text-sm text-luxury-black font-medium">{value}</span>
                    </div>
                  ))}
                </div>

                <div className="flex items-center gap-3 pt-6 border-t border-luxury-border">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-xs text-emerald-600 font-semibold tracking-wider uppercase">Available Now</span>
                </div>
              </div>

              {/* Decorative cards behind */}
              <div className="absolute -top-4 -right-4 w-96 h-full rounded-2xl border border-luxury-gold/20 -z-0" />
              <div className="absolute -bottom-4 -left-4 w-96 h-full rounded-2xl border border-luxury-gold/10 -z-0" />

              {/* Badges */}
              <div className="absolute -top-4 -left-6 px-4 py-2.5 rounded-lg bg-luxury-white border border-luxury-border shadow-lg z-20">
                <span className="text-xs font-semibold text-luxury-gold tracking-wider">Most Coveted</span>
              </div>
              <div className="absolute -bottom-3 -right-6 px-4 py-2.5 rounded-lg bg-luxury-dark text-luxury-white shadow-xl z-20 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-400" />
                <span className="text-xs font-medium tracking-wider uppercase">In Stock</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
