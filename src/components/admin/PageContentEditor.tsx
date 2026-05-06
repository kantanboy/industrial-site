'use client';

import { useState, useEffect } from 'react';
import { Save, RefreshCw, ChevronDown, ChevronUp } from 'lucide-react';
import RichTextEditor from '@/components/ui/RichTextEditor';
import type { PageContent } from '@/types/page-content';

const SECTION_GROUPS: Record<string, { label: string; labelZh: string; sections: string[] }> = {
  hero: { label: 'Hero Section', labelZh: '主页横幅', sections: ['hero_title', 'hero_subtitle'] },
  categories: { label: 'Product Categories', labelZh: '产品分类区', sections: ['categories_title', 'categories_subtitle'] },
  features: { label: 'Features Section', labelZh: '优势特性区', sections: ['features_title', 'features_subtitle'] },
  stats: { label: 'Stats Section', labelZh: '数据统计区', sections: ['stats_title', 'stats_subtitle'] },
  cta: { label: 'CTA Section', labelZh: '转化号召区', sections: ['cta_title', 'cta_subtitle'] },
  about: { label: 'About Page', labelZh: '关于我们', sections: ['about_intro', 'about_mission'] },
  solutions_cta: { label: 'Solutions CTA', labelZh: '方案页CTA', sections: ['solutions_cta_title', 'solutions_cta_desc'] },
};

interface Props {
  token: string;
  locale: string;
}

export default function PageContentEditor({ token, locale }: Props) {
  const [content, setContent] = useState<PageContent>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetch('/api/admin/page-content', { headers: { Authorization: `Bearer ${token}` } })
      .then(r => r.json()).then(setContent).finally(() => setLoading(false));
  }, [token]);

  const handleSave = async (sectionKey: string) => {
    setSaving(true); setMessage('');
    try {
      const res = await fetch('/api/admin/page-content', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ sections: { [sectionKey]: content[sectionKey] } }),
      });
      if (res.ok) {
        setMessage(locale === 'zh' ? '保存成功!' : 'Saved!');
        setTimeout(() => setMessage(''), 2000);
      }
    } finally { setSaving(false); }
  };

  const updateSection = (key: string, lang: 'en' | 'zh', value: string) => {
    setContent(prev => ({ ...prev, [key]: { ...(prev[key] || { en: '', zh: '' }), [lang]: value } }));
  };

  if (loading) {
    return (
      <div className="text-center py-20">
        <div className="animate-spin w-8 h-8 border-2 border-industrial-600 border-t-accent-cyan rounded-full mx-auto" />
        <p className="text-industrial-400 mt-3">{locale === 'zh' ? '加载中...' : 'Loading...'}</p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold text-white">{locale === 'zh' ? '页面内容编辑' : 'Page Content Editor'}</h2>
          <p className="text-industrial-400 text-sm mt-1">{locale === 'zh' ? '像编辑Word文档一样编辑网站内容，支持中英文双语' : 'Edit website content like a Word document, bilingual EN/ZH'}</p>
        </div>
        {message && <span className="text-green-400 text-sm animate-slide-up-fade">{message}</span>}
      </div>

      <div className="space-y-3">
        {Object.entries(SECTION_GROUPS).map(([groupKey, group]) => (
          <div key={groupKey} className="gradient-card rounded-xl overflow-hidden">
            <button
              onClick={() => setExpanded(expanded === groupKey ? null : groupKey)}
              className="w-full flex items-center justify-between p-4 hover:bg-industrial-800/40 transition-colors"
            >
              <div className="flex items-center gap-3">
                <span className="text-white font-medium">{locale === 'zh' ? group.labelZh : group.label}</span>
                <span className="text-industrial-500 text-xs">({group.sections.length} {locale === 'zh' ? '个区块' : 'sections'})</span>
              </div>
              {expanded === groupKey ? <ChevronUp size={18} className="text-industrial-400" /> : <ChevronDown size={18} className="text-industrial-400" />}
            </button>

            {expanded === groupKey && (
              <div className="p-4 border-t border-industrial-600/30 space-y-5">
                {group.sections.map((sectionKey) => (
                  <div key={sectionKey} className="space-y-3">
                    <div className="text-xs text-industrial-400 uppercase tracking-wider">{sectionKey}</div>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs text-industrial-400 mb-1">English</label>
                        <RichTextEditor
                          content={content[sectionKey]?.en || ''}
                          onChange={(html) => updateSection(sectionKey, 'en', html)}
                          placeholder={`Edit ${sectionKey} in English...`}
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-industrial-400 mb-1">中文</label>
                        <RichTextEditor
                          content={content[sectionKey]?.zh || ''}
                          onChange={(html) => updateSection(sectionKey, 'zh', html)}
                          placeholder={`编辑 ${sectionKey} 中文内容...`}
                        />
                      </div>
                    </div>
                    <div className="flex justify-end">
                      <button
                        onClick={() => handleSave(sectionKey)}
                        disabled={saving}
                        className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-accent-cyan/20 text-accent-cyan text-sm hover:bg-accent-cyan/30 transition-colors disabled:opacity-50"
                      >
                        <Save size={14} />{locale === 'zh' ? '保存' : 'Save'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
