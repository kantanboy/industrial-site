import fs from 'fs';
import path from 'path';
import type { NotificationConfig } from '@/types/notification-config';

const DATA_FILE = path.join(process.cwd(), 'data', 'notification-config.json');

function ensure() {
  const dir = path.join(process.cwd(), 'data');
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

function defaultConfig(): NotificationConfig {
  return {
    version: 1,
    enabled: true,
    channels: {
      email: { enabled: true, config: { smtpHost: '', smtpPort: 587, smtpSecure: false, smtpUser: '', smtpPass: '', fromAddress: 'notifications@indauto-industrial.com', toAddresses: 'info@indauto-industrial.com' } },
      wechat_work: { enabled: false, config: { webhookUrl: '' } },
      whatsapp: { enabled: false, config: { webhookUrl: '', apiKey: '' } },
      qq: { enabled: false, config: { webhookUrl: '' } },
      linkedin: { enabled: false, config: { webhookUrl: '' } },
      tiktok: { enabled: false, config: { webhookUrl: '' } },
    },
    triggers: { contact_form: true, chat_lead: true },
    messageTemplates: {
      contact_form: { title: 'New Inquiry - {name}', body: 'Name: {name}\nCompany: {company}\nEmail: {email}\nPhone: {phone}\nSubject: {subject}\nMessage: {message}' },
      chat_lead: { title: 'New Chat Lead - {name}', body: 'User contacted via chat. Please follow up promptly.' },
    },
  };
}

export function loadNotificationConfig(): NotificationConfig {
  ensure();
  if (fs.existsSync(DATA_FILE)) {
    return JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'));
  }
  return defaultConfig();
}

export function saveNotificationConfig(config: NotificationConfig): boolean {
  try {
    ensure();
    fs.writeFileSync(DATA_FILE, JSON.stringify(config, null, 2), 'utf-8');
    return true;
  } catch { return false; }
}
