'use client';

import { useState } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle, AlertCircle } from 'lucide-react';

export default function ContactPage() {
  const t = useTranslations('contact');
  const locale = useLocale();

  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setStatus('success');
        setFormData({ name: '', company: '', email: '', phone: '', subject: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <>
      {/* Header */}
      <section className="bg-luxury-dark border-b border-white/[0.06] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="section-tag">{t('title')}</span>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-white mt-4 mb-4">{t('title')}</h1>
          <div className="gold-divider mb-6" />
          <p className="text-white/40 text-lg max-w-xl mx-auto font-light">{t('subtitle')}</p>
        </div>
      </section>

      {/* Content */}
      <section className="py-20 bg-luxury-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-10">
            {/* Form */}
            <div className="lg:col-span-2">
              <div className="luxury-card rounded-2xl p-8 md:p-10 bg-luxury-white">
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs text-luxury-gray font-medium mb-1.5 tracking-wider uppercase">{t('form.name')} *</label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-luxury-cream border border-luxury-border rounded-lg text-sm text-luxury-black placeholder-luxury-light focus:outline-none focus:border-luxury-gold/40 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-luxury-gray font-medium mb-1.5 tracking-wider uppercase">{t('form.company')}</label>
                      <input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-luxury-cream border border-luxury-border rounded-lg text-sm text-luxury-black placeholder-luxury-light focus:outline-none focus:border-luxury-gold/40 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs text-luxury-gray font-medium mb-1.5 tracking-wider uppercase">{t('form.email')} *</label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-luxury-cream border border-luxury-border rounded-lg text-sm text-luxury-black placeholder-luxury-light focus:outline-none focus:border-luxury-gold/40 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-luxury-gray font-medium mb-1.5 tracking-wider uppercase">{t('form.phone')}</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-luxury-cream border border-luxury-border rounded-lg text-sm text-luxury-black placeholder-luxury-light focus:outline-none focus:border-luxury-gold/40 transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs text-luxury-gray font-medium mb-1.5 tracking-wider uppercase">{t('form.subject')}</label>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-luxury-cream border border-luxury-border rounded-lg text-sm text-luxury-black placeholder-luxury-light focus:outline-none focus:border-luxury-gold/40 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs text-luxury-gray font-medium mb-1.5 tracking-wider uppercase">{t('form.message')} *</label>
                    <textarea
                      name="message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-luxury-cream border border-luxury-border rounded-lg text-sm text-luxury-black placeholder-luxury-light focus:outline-none focus:border-luxury-gold/40 transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status === 'loading' || status === 'success'}
                    className="btn-gold inline-flex items-center gap-2 px-8 py-3.5 rounded text-sm tracking-wider disabled:opacity-50"
                  >
                    {status === 'loading' ? (
                      <span className="flex items-center gap-2">
                        <span className="animate-spin w-4 h-4 border-2 border-white/30 border-t-white rounded-full" />
                        Sending...
                      </span>
                    ) : (
                      <>
                        <Send size={16} />
                        {t('form.submit')}
                      </>
                    )}
                  </button>
                </form>

                {status === 'success' && (
                  <div className="mt-4 p-4 rounded-lg bg-emerald-50 border border-emerald-200 flex items-center gap-2 text-emerald-700 text-sm">
                    <CheckCircle size={16} />
                    {t('form.success')}
                  </div>
                )}
                {status === 'error' && (
                  <div className="mt-4 p-4 rounded-lg bg-red-50 border border-red-200 flex items-center gap-2 text-red-700 text-sm">
                    <AlertCircle size={16} />
                    {t('form.error')}
                  </div>
                )}
              </div>
            </div>

            {/* Contact Info Sidebar */}
            <div>
              <div className="luxury-card rounded-2xl p-8 bg-luxury-white sticky top-24">
                <h3 className="font-serif text-xl font-semibold text-luxury-black mb-6">{t('info.title')}</h3>
                <div className="space-y-5">
                  {[
                    { icon: Phone, labelKey: 'phone', value: '+49 89 1234 5678' },
                    { icon: Mail, labelKey: 'email', value: 'curators@aurum-industrial.com' },
                    { icon: MapPin, labelKey: 'address', value: 'Shanghai · Munich' },
                    { icon: Clock, labelKey: 'hours', value: t('info.hours_value') },
                  ].map(({ icon: Icon, labelKey, value }) => (
                    <div key={labelKey} className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-lg bg-luxury-cream border border-luxury-border flex items-center justify-center flex-shrink-0">
                        <Icon size={16} className="text-luxury-gold" />
                      </div>
                      <div>
                        <div className="text-[10px] text-luxury-gray font-medium tracking-wider uppercase mb-0.5">{t(`info.${labelKey}`)}</div>
                        <div className="text-luxury-black text-sm font-medium">{value}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
