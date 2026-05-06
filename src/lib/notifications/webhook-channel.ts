import type { ChannelHandler } from './channel-handler';
import type { ChannelConfig, FormattedMessage, ChannelResult } from '@/types/notification-config';

function buildPayload(channelName: string, message: FormattedMessage) {
  switch (channelName) {
    case 'wechat_work':
      return { msgtype: 'markdown', markdown: { content: `## ${message.title}\n${message.body}` } };
    case 'whatsapp':
      return { messaging_product: 'whatsapp', to: '', type: 'text', text: { body: `${message.title}\n\n${message.body}` } };
    default:
      return { title: message.title, body: message.body, timestamp: new Date().toISOString() };
  }
}

export function createWebhookChannel(channelName: string): ChannelHandler {
  return {
    name: channelName,
    async send(message: FormattedMessage, config: ChannelConfig): Promise<ChannelResult> {
      const url = config.config.webhookUrl as string;
      if (!url) {
        return { channel: channelName, success: false, error: 'Webhook URL not configured' };
      }
      try {
        const apiKey = config.config.apiKey as string | undefined;
        const headers: Record<string, string> = { 'Content-Type': 'application/json' };
        if (apiKey) headers['Authorization'] = `Bearer ${apiKey}`;

        const res = await fetch(url, {
          method: 'POST',
          headers,
          body: JSON.stringify(buildPayload(channelName, message)),
          signal: AbortSignal.timeout(5000),
        });
        if (!res.ok) return { channel: channelName, success: false, error: `HTTP ${res.status}` };
        return { channel: channelName, success: true };
      } catch (err) {
        return { channel: channelName, success: false, error: String(err) };
      }
    },
  };
}
