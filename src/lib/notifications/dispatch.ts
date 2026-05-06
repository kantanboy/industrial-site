import { loadNotificationConfig } from '@/lib/notification-config-data';
import { emailChannel } from './email-channel';
import { createWebhookChannel } from './webhook-channel';
import type { ChannelResult } from '@/types/notification-config';

export async function dispatchNotification(
  type: 'contact_form' | 'chat_lead',
  data: Record<string, string>
): Promise<ChannelResult[]> {
  const config = loadNotificationConfig();
  if (!config.enabled) return [];
  if (!config.triggers[type]) return [];

  const template = config.messageTemplates[type];
  if (!template) return [];

  const title = Object.entries(data).reduce((s, [k, v]) => s.replace(`{${k}}`, v), template.title);
  const body = Object.entries(data).reduce((s, [k, v]) => s.replace(`{${k}}`, v), template.body);

  const results: ChannelResult[] = [];

  for (const [name, channelConfig] of Object.entries(config.channels)) {
    if (!channelConfig.enabled) continue;

    let handler;
    if (name === 'email') {
      handler = emailChannel;
    } else {
      handler = createWebhookChannel(name);
    }

    const result = await handler.send({ title, body }, channelConfig);
    results.push(result);
  }

  return results;
}
