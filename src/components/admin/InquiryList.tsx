'use client';

import { useState } from 'react';
import { MessageSquare, ChevronDown, ChevronUp } from 'lucide-react';

interface Inquiry {
  id: string; name: string; company: string; email: string;
  phone: string; subject: string; message: string; createdAt: string; status: string;
}

interface Props {
  inquiries: Inquiry[];
  loading: boolean;
  locale: string;
  t: (key: string) => string;
}

export default function InquiryList({ inquiries, loading, locale, t }: Props) {
  const [expanded, setExpanded] = useState<string | null>(null);

  if (loading) {
    return (
      <div className="text-center py-12">
        <div className="animate-spin w-8 h-8 border-2 border-industrial-600 border-t-accent-cyan rounded-full mx-auto" />
      </div>
    );
  }

  if (inquiries.length === 0) {
    return (
      <div className="gradient-card rounded-xl p-12 text-center">
        <MessageSquare size={40} className="mx-auto text-industrial-500 mb-3" />
        <p className="text-industrial-400">{t('no_inquiries')}</p>
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-xl font-bold text-white mb-6">{t('inquiries')}</h2>
      <div className="space-y-4">
        {inquiries.map((inq) => (
          <div key={inq.id} className="gradient-card rounded-xl p-5">
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 className="text-white font-semibold">{inq.name}</h3>
                <p className="text-industrial-400 text-sm">{inq.company || '-'}</p>
              </div>
              <span className={`px-2 py-0.5 rounded text-xs font-medium ${inq.status === 'new' ? 'bg-green-500/20 text-green-400' : 'bg-industrial-600/20 text-industrial-400'}`}>
                {inq.status === 'new' ? 'NEW' : inq.status}
              </span>
            </div>
            <div className="grid sm:grid-cols-2 gap-2 text-sm mb-3 text-industrial-400">
              <div>{inq.email} {inq.phone ? `| ${inq.phone}` : ''}</div>
              <div className="sm:text-right">{new Date(inq.createdAt).toLocaleString(locale === 'zh' ? 'zh-CN' : 'en-US')}</div>
            </div>
            {inq.subject && <div className="text-sm text-accent-cyan mb-2">[{inq.subject}]</div>}
            <button onClick={() => setExpanded(expanded === inq.id ? null : inq.id)}
              className="flex items-center gap-1 text-industrial-400 hover:text-white text-sm mb-2">
              {expanded === inq.id ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
              {expanded === inq.id ? (locale === 'zh' ? '收起' : 'Collapse') : (locale === 'zh' ? '查看留言' : 'View')}
            </button>
            {expanded === inq.id && (
              <p className="text-industrial-200 text-sm leading-relaxed bg-industrial-800/50 rounded-lg p-3">{inq.message}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
