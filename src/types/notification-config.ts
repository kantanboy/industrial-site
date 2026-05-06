export interface ChannelConfig {
  enabled: boolean;
  config: Record<string, string | number | boolean>;
}

export interface NotificationConfig {
  version: number;
  enabled: boolean;
  channels: Record<string, ChannelConfig>;
  triggers: Record<string, boolean>;
  messageTemplates: Record<string, { title: string; body: string }>;
}

export interface FormattedMessage {
  title: string;
  body: string;
}

export interface ChannelResult {
  channel: string;
  success: boolean;
  error?: string;
}
