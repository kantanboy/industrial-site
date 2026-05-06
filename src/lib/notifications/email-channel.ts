import { createTransport } from 'nodemailer';
import type { ChannelHandler } from './channel-handler';
import type { ChannelConfig, FormattedMessage, ChannelResult } from '@/types/notification-config';

export const emailChannel: ChannelHandler = {
  name: 'email',
  async send(message: FormattedMessage, config: ChannelConfig): Promise<ChannelResult> {
    const host = config.config.smtpHost as string;
    const port = config.config.smtpPort as number;
    const user = config.config.smtpUser as string;
    const pass = config.config.smtpPass as string;
    const from = (config.config.fromAddress as string) || 'notifications@indauto-industrial.com';
    const to = (config.config.toAddresses as string) || 'info@indauto-industrial.com';

    if (!host || !user || !pass) {
      return { channel: 'email', success: false, error: 'Email not configured. Set SMTP host/user/pass in admin.' };
    }

    try {
      const transporter = createTransport({ host, port, secure: false, auth: { user, pass } });
      await transporter.sendMail({ from, to, subject: message.title, text: message.body, html: `<pre style="font-family: monospace;">${message.body.replace(/\n/g, '<br>')}</pre>` });
      return { channel: 'email', success: true };
    } catch (err) {
      return { channel: 'email', success: false, error: String(err) };
    }
  },
};
