import type { ChannelConfig, FormattedMessage, ChannelResult } from '@/types/notification-config';

export interface ChannelHandler {
  name: string;
  send(message: FormattedMessage, config: ChannelConfig): Promise<ChannelResult>;
}
