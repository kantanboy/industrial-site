'use client';

import { useState, useEffect } from 'react';
import { Save, Bell, Mail, MessageCircle, Send, RefreshCw } from 'lucide-react';
import type { NotificationConfig as NC } from '@/types/notification-config';

const channelMeta: Record<string, { icon: React.ElementType; label: string; labelZh: string; fields: { key: string; label: string; labelZh: string; type: string }[] }> = {
  email: { icon: Mail, label: 'Email', labelZh: '邮件', fields: [
    { key: 'smtpHost', label: 'SMTP Host', labelZh: 'SMTP服务器', type: 'text' },
    { key: 'smtpPort', label: 'Port', labelZh: '端口', type: 'number' },
    { key: 'smtpUser', label: 'Username', labelZh: '用户名', type: 'text' },
    { key: 'smtpPass', label: 'Password', labelZh: '密码', type: 'password' },
    { key: 'fromAddress', label: 'From', labelZh: '发送地址', type: 'text' },
    { key: 'toAddresses', label: 'To', labelZh: '接收地址', type: 'text' },
  ]},
  wechat_work: { icon: MessageCircle, label: 'WeChat Work', labelZh: '企业微信', fields: [{ key: 'webhookUrl', label: 'Webhook URL', labelZh: 'Webhook地址', type: 'text' }] },
  whatsapp: { icon: MessageCircle, label: 'WhatsApp', labelZh: 'WhatsApp', fields: [
    { key: 'webhookUrl', label: 'Webhook URL', labelZh: 'Webhook地址', type: 'text' },
    { key: 'apiKey', label: 'API Key', labelZh: 'API密钥', type: 'text' },
  ]},
  qq: { icon: MessageCircle, label: 'QQ', labelZh: 'QQ', fields: [{ key: 'webhookUrl', label: 'Webhook URL', labelZh: 'Webhook地址', type: 'text' }] },
  linkedin: { icon: MessageCircle, label: 'LinkedIn', labelZh: 'LinkedIn', fields: [{ key: 'webhookUrl', label: 'Webhook URL', labelZh: 'Webhook地址', type: 'text' }] },
  tiktok: { icon: MessageCircle, label: 'TikTok', labelZh: 'TikTok', fields: [{ key: 'webhookUrl', label: 'Webhook URL', labelZh: 'Webhook地址', type: 'text' }] },
};

interface Props {
  token: string;
  locale: string;
}

export default function NotificationConfig({ token, locale }: Props) {
  const [config, setConfig] = useState<NC | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetch('/api/admin/notification-config', { headers: { Authorization: `Bearer ${token}` } })
      .then(r => r.json()).then(setConfig).finally(() => setLoading(false));
  }, [token]);

  const handleSave = async () => {
    setSaving(true); setMessage('');
    try {
      const res = await fetch('/api/admin/notification-config', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify(config),
      });
      setMessage(res.ok ? (locale === 'zh' ? '保存成功!' : 'Saved!') : (locale === 'zh' ? '保存失败' : 'Save failed'));
    } finally { setSaving(false); setTimeout(() => setMessage(''), 3000); }
  };

  if (loading || !config) {
    return <div className="text-center py-20"><div className="animate-spin w-8 h-8 border-2 border-industrial-600 border-t-accent-cyan rounded-full mx-auto" /></div>;
  }

  const updateChannel = (name: string, field: string, value: string | number | boolean) => {
    setConfig(prev => ({
      ...prev!,
      channels: { ...prev!.channels, [name]: { ...prev!.channels[name], [field === 'enabled' ? 'enabled' : 'config']: field === 'enabled' ? value : { ...prev!.channels[name].config, [field]: value } } },
    }));
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold text-white">{locale === 'zh' ? '通知推送设置' : 'Notification Settings'}</h2>
          <p className="text-industrial-400 text-sm mt-1">{locale === 'zh' ? '配置客户咨询推送到微信、QQ、WhatsApp等社交平台' : 'Configure push notifications for customer inquiries to social platforms'}</p>
        </div>
        <div className="flex items-center gap-3">
          {message && <span className={`text-sm ${message.includes('成功') || message.includes('Saved') ? 'text-green-400' : 'text-red-400'}`}>{message}</span>}
          <button onClick={handleSave} disabled={saving} className="flex items-center gap-2 px-5 py-2 rounded-lg bg-gradient-to-r from-accent-cyan to-accent-teal text-white font-medium hover:shadow-lg disabled:opacity-50">
            <Save size={16} />{locale === 'zh' ? '保存配置' : 'Save Config'}
          </button>
        </div>
      </div>

      {/* Global toggle */}
      <div className="gradient-card rounded-xl p-4 mb-6">
        <label className="flex items-center gap-3 cursor-pointer">
          <input type="checkbox" checked={config.enabled} onChange={e => setConfig(prev => ({ ...prev!, enabled: e.target.checked }))}
            className="w-5 h-5 rounded bg-industrial-800 border-industrial-500 text-accent-cyan" />
          <div>
            <div className="text-white font-medium">{locale === 'zh' ? '启用通知推送' : 'Enable Notifications'}</div>
            <div className="text-industrial-400 text-xs">{locale === 'zh' ? '关闭后所有平台都不会收到推送' : 'When disabled, no notifications will be sent'}</div>
          </div>
        </label>
      </div>

      {/* Channels */}
      <div className="space-y-4 mb-6">
        <h3 className="text-white font-semibold flex items-center gap-2"><Bell size={16} className="text-accent-cyan" />{locale === 'zh' ? '推送渠道' : 'Channels'}</h3>
        {Object.entries(channelMeta).map(([name, meta]) => {
          const ch = config.channels[name];
          const Icon = meta.icon;
          return (
            <div key={name} className="gradient-card rounded-xl p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Icon size={18} className="text-accent-cyan" />
                  <span className="text-white font-medium">{locale === 'zh' ? meta.labelZh : meta.label}</span>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" checked={ch?.enabled || false} onChange={e => updateChannel(name, 'enabled', e.target.checked)}
                    className="sr-only peer" />
                  <div className="w-9 h-5 bg-industrial-600 rounded-full peer-checked:bg-accent-cyan peer-checked:after:translate-x-4 after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all" />
                </label>
              </div>
              {ch?.enabled && (
                <div className="grid grid-cols-2 gap-3 pt-3 border-t border-industrial-600/30">
                  {meta.fields.map((f) => (
                    <div key={f.key} className={f.key === 'smtpHost' || f.key === 'webhookUrl' ? 'col-span-2' : ''}>
                      <label className="block text-xs text-industrial-400 mb-1">{locale === 'zh' ? f.labelZh : f.label}</label>
                      <input type={f.type} value={String(ch.config[f.key] || '')}
                        onChange={e => updateChannel(name, f.key, f.type === 'number' ? parseInt(e.target.value) || 0 : e.target.value)}
                        className="w-full px-3 py-1.5 text-sm bg-industrial-800 border border-industrial-600/40 rounded text-white focus:outline-none focus:border-accent-cyan/60" />
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Triggers */}
      <div className="gradient-card rounded-xl p-4 mb-6">
        <h3 className="text-white font-semibold mb-3">{locale === 'zh' ? '触发条件' : 'Triggers'}</h3>
        {Object.entries(config.triggers).map(([key, enabled]) => (
          <label key={key} className="flex items-center justify-between py-2 cursor-pointer">
            <span className="text-industrial-200 text-sm">
              {key === 'contact_form' ? (locale === 'zh' ? '联系表单提交' : 'Contact Form Submit') :
               key === 'chat_lead' ? (locale === 'zh' ? '聊天意向客户' : 'Chat Lead Detected') : key}
            </span>
            <input type="checkbox" checked={enabled} onChange={e => setConfig(prev => ({ ...prev!, triggers: { ...prev!.triggers, [key]: e.target.checked } }))}
              className="w-4 h-4 rounded bg-industrial-800 border-industrial-500 text-accent-cyan" />
          </label>
        ))}
      </div>

      {/* Templates Preview */}
      <div className="gradient-card rounded-xl p-4">
        <h3 className="text-white font-semibold mb-3">{locale === 'zh' ? '消息模板预览' : 'Message Templates'}</h3>
        {Object.entries(config.messageTemplates).map(([key, tmpl]) => (
          <div key={key} className="mb-3 last:mb-0">
            <div className="text-xs text-industrial-400 mb-1">{key}</div>
            <div className="bg-industrial-800 rounded-lg p-3">
              <div className="text-white text-xs mb-1"><strong>{tmpl.title}</strong></div>
              <pre className="text-industrial-300 text-xs whitespace-pre-wrap">{tmpl.body}</pre>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
