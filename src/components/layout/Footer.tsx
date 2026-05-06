'use client';

import Link from 'next/link';
import { useTranslations, useLocale } from 'next-intl';
import { Mail, Phone, MapPin, ChevronRight } from 'lucide-react';

export default function Footer() {
  const t = useTranslations('footer');
  const locale = useLocale();
  const navT = useTranslations('nav');

  const collectionLinks = [
    { href: '/products?cat=plc', label: 'PLC Controllers' },
    { href: '/products?cat=hmi', label: 'HMI Interfaces' },
    { href: '/products?cat=siemens', label: 'Siemens Atelier' },
    { href: '/products?cat=mitsubishi', label: 'Mitsubishi Reserve' },
    { href: '/products?cat=ai-vision', label: 'AI Perception' },
  ];

  const companyLinks = [
    { href: '/solutions', labelKey: 'solutions' },
    { href: '/about', labelKey: 'about' },
    { href: '/contact', labelKey: 'contact' },
  ];

  return (
    <footer className="bg-luxury-dark text-white">
      {/* Top gold line */}
      <div className="h-px bg-gradient-to-r from-transparent via-luxury-gold/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-16">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href={`/${locale}`} className="inline-flex items-center gap-3 mb-6 group">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-luxury-gold to-luxury-gold-dark flex items-center justify-center text-white font-serif font-bold text-base">
                A
              </div>
              <div>
                <div className="font-serif text-base font-semibold tracking-wide text-white leading-tight">
                  AURUM
                </div>
                <div className="text-[9px] text-luxury-gold tracking-[0.25em] uppercase leading-tight font-medium">
                  Industrial
                </div>
              </div>
            </Link>
            <p className="text-white/40 text-sm leading-relaxed mb-6 font-light">
              {t('desc')}
            </p>
          </div>

          {/* Collection */}
          <div>
            <h4 className="text-white font-semibold mb-6 text-xs tracking-[0.2em] uppercase">{t('collection')}</h4>
            <ul className="space-y-3">
              {collectionLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={`/${locale}${link.href}`}
                    className="text-white/40 hover:text-luxury-gold text-sm transition-colors flex items-center gap-1.5 group"
                  >
                    <ChevronRight size={10} className="text-luxury-gold/0 group-hover:text-luxury-gold/60 transition-all" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-white font-semibold mb-6 text-xs tracking-[0.2em] uppercase">{t('company')}</h4>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={`/${locale}${link.href}`}
                    className="text-white/40 hover:text-luxury-gold text-sm transition-colors flex items-center gap-1.5 group"
                  >
                    <ChevronRight size={10} className="text-luxury-gold/0 group-hover:text-luxury-gold/60 transition-all" />
                    {navT(link.labelKey as 'solutions' | 'about' | 'contact')}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href={`/${locale}/contact`}
                  className="text-white/40 hover:text-luxury-gold text-sm transition-colors flex items-center gap-1.5 group"
                >
                  <ChevronRight size={10} className="text-luxury-gold/0 group-hover:text-luxury-gold/60 transition-all" />
                  {t('privacy')}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/contact`}
                  className="text-white/40 hover:text-luxury-gold text-sm transition-colors flex items-center gap-1.5 group"
                >
                  <ChevronRight size={10} className="text-luxury-gold/0 group-hover:text-luxury-gold/60 transition-all" />
                  {t('terms')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-6 text-xs tracking-[0.2em] uppercase">{t('contact_us')}</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-white/40 text-sm group">
                <Phone size={15} className="mt-0.5 flex-shrink-0 text-luxury-gold/60" />
                <span className="group-hover:text-white/60 transition-colors">+49 89 1234 5678</span>
              </li>
              <li className="flex items-start gap-3 text-white/40 text-sm group">
                <Mail size={15} className="mt-0.5 flex-shrink-0 text-luxury-gold/60" />
                <span className="group-hover:text-white/60 transition-colors">curators@aurum-industrial.com</span>
              </li>
              <li className="flex items-start gap-3 text-white/40 text-sm group">
                <MapPin size={15} className="mt-0.5 flex-shrink-0 text-luxury-gold/60" />
                <span className="group-hover:text-white/60 transition-colors">Shanghai · Munich</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/25 text-xs font-light">
            &copy; {new Date().getFullYear()} AURUM Industrial. {t('copyright')}.
          </p>
          <div className="flex items-center gap-4 text-white/25 text-xs">
            <span>{t('privacy')}</span>
            <span className="w-px h-3 bg-white/10" />
            <span>{t('terms')}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
