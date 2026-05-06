'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTranslations, useLocale } from 'next-intl';
import { useState } from 'react';
import { Menu, X, Globe, ChevronDown } from 'lucide-react';

export default function Header() {
  const t = useTranslations('nav');
  const locale = useLocale();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);

  const getHref = (l: string) => {
    const path = pathname.replace(/^\/(zh|en)/, '');
    return `/${l}${path}`;
  };

  const links = [
    { href: '', label: t('home') },
    { href: '/products', label: t('products') },
    { href: '/solutions', label: t('solutions') },
    { href: '/about', label: t('about') },
    { href: '/contact', label: t('contact') },
  ];

  return (
    <header className="sticky top-0 z-50 bg-luxury-cream/90 backdrop-blur-xl border-b border-luxury-border/60">
      {/* Top accent line */}
      <div className="h-px bg-gradient-to-r from-transparent via-luxury-gold/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href={`/${locale}`} className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-luxury-gold to-luxury-gold-dark flex items-center justify-center text-white font-serif font-bold text-lg shadow-sm group-hover:shadow-md group-hover:shadow-luxury-gold/20 transition-shadow">
              A
            </div>
            <div className="hidden sm:block">
              <div className="font-serif text-base font-semibold tracking-wide text-luxury-black leading-tight">
                AURUM
              </div>
              <div className="text-[9px] text-luxury-gold tracking-[0.25em] uppercase leading-tight font-medium">
                Industrial
              </div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-0">
            {links.map((link) => {
              const href = `/${locale}${link.href}`;
              const isActive = pathname === href || (link.href === '' && pathname === `/${locale}`);
              return (
                <Link
                  key={link.href}
                  href={href}
                  className={`relative px-4 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-luxury-gold'
                      : 'text-luxury-gray hover:text-luxury-black'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-0.5 bg-luxury-gold rounded-full" />
                  )}
                </Link>
              );
            })}

            {/* Language Switcher */}
            <div className="relative ml-4">
              <button
                onClick={() => setLangOpen(!langOpen)}
                className="flex items-center gap-1.5 px-3 py-2 rounded-md text-sm text-luxury-gray hover:text-luxury-black transition-colors"
                aria-label="Switch language"
              >
                <Globe size={14} />
                <span className="text-xs font-medium">{locale === 'zh' ? '中文' : 'EN'}</span>
                <ChevronDown size={10} />
              </button>
              {langOpen && (
                <div className="absolute right-0 mt-1 w-28 bg-white border border-luxury-border rounded-lg shadow-xl py-1 z-50">
                  <Link
                    href={getHref('zh')}
                    onClick={() => setLangOpen(false)}
                    className={`block px-4 py-2 text-sm ${locale === 'zh' ? 'text-luxury-gold font-medium' : 'text-luxury-gray hover:text-luxury-black hover:bg-luxury-cream'}`}
                  >
                    中文
                  </Link>
                  <Link
                    href={getHref('en')}
                    onClick={() => setLangOpen(false)}
                    className={`block px-4 py-2 text-sm ${locale === 'en' ? 'text-luxury-gold font-medium' : 'text-luxury-gray hover:text-luxury-black hover:bg-luxury-cream'}`}
                  >
                    English
                  </Link>
                </div>
              )}
            </div>

            <Link
              href={`/${locale}/admin`}
              className="ml-4 px-4 py-2 rounded-lg border border-luxury-border text-xs text-luxury-light hover:text-luxury-black hover:border-luxury-gold/30 transition-all"
            >
              {t('admin')}
            </Link>
          </nav>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-md text-luxury-gray hover:text-luxury-black"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile Nav */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-luxury-border/60 bg-luxury-cream">
            {links.map((link) => {
              const href = `/${locale}${link.href}`;
              const isActive = pathname === href || (link.href === '' && pathname === `/${locale}`);
              return (
                <Link
                  key={link.href}
                  href={href}
                  onClick={() => setIsOpen(false)}
                  className={`block px-3 py-3 text-base font-medium ${
                    isActive
                      ? 'text-luxury-gold'
                      : 'text-luxury-gray hover:text-luxury-black'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <div className="flex items-center gap-3 px-3 pt-3 border-t border-luxury-border/60 mt-3">
              <Link
                href={getHref('zh')}
                onClick={() => setIsOpen(false)}
                className={`text-sm px-3 py-1.5 rounded ${locale === 'zh' ? 'text-luxury-gold font-medium' : 'text-luxury-gray'}`}
              >
                中文
              </Link>
              <Link
                href={getHref('en')}
                onClick={() => setIsOpen(false)}
                className={`text-sm px-3 py-1.5 rounded ${locale === 'en' ? 'text-luxury-gold font-medium' : 'text-luxury-gray'}`}
              >
                English
              </Link>
              <Link
                href={`/${locale}/admin`}
                onClick={() => setIsOpen(false)}
                className="ml-auto text-sm text-luxury-light hover:text-luxury-black"
              >
                {t('admin')}
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
