'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { usePathname } from 'next/navigation';
import { MessageSquare, X, Send, Bot, User, Minimize2, Volume2, VolumeX } from 'lucide-react';
import { getPageContext } from '@/lib/page-context';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

function playNotificationSound() {
  try {
    const ctx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.frequency.value = 1000;
    osc.type = 'sine';
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3);
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 0.3);
  } catch { /* audio not available */ }
}

const LEAD_KEYWORDS = ['price', 'quote', 'buy', 'order', 'contact', 'phone', 'email', 'demo',
  '价格', '报价', '购买', '订单', '联系', '电话', '邮箱', '演示', '咨询', '采购'];

function isLeadMessage(text: string): boolean {
  const lower = text.toLowerCase();
  return LEAD_KEYWORDS.some(kw => lower.includes(kw));
}

export default function ChatWidget() {
  const t = useTranslations('chat');
  const locale = useLocale();
  const pathname = usePathname();

  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([{ role: 'assistant', content: t('welcome') }]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [leadNotified, setLeadNotified] = useState(false);
  const userMsgCountRef = useRef(0);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = useCallback(async () => {
    if (!input.trim() || loading) return;

    const userMsg: Message = { role: 'user', content: input.trim() };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    // Lead detection
    userMsgCountRef.current += 1;
    if (!leadNotified && userMsgCountRef.current >= 2 && isLeadMessage(userMsg.content)) {
      setLeadNotified(true);
      const allUserText = [...messages.filter(m => m.role === 'user'), userMsg].map(m => m.content).join(' | ');
      fetch('/api/chat/lead-notify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: allUserText, pageUrl: pathname }),
      }).catch(() => { /* fire-and-forget */ });
    }

    try {
      const context = getPageContext(pathname);
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...messages, userMsg],
          locale,
          pageContext: context,
        }),
      });

      const data = await res.json();
      const reply = data.reply || (locale === 'zh' ? '抱歉，请稍后再试。' : 'Sorry, please try again.');

      setMessages((prev) => [...prev, { role: 'assistant', content: reply }]);

      if (soundEnabled) {
        playNotificationSound();
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: locale === 'zh' ? '抱歉，我暂时无法回复。请稍后再试或致电400-888-9999。' : 'Sorry, unable to respond. Please try later or call 400-888-9999.' },
      ]);
    } finally {
      setLoading(false);
    }
  }, [input, loading, messages, locale, pathname, soundEnabled, leadNotified]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleOpen = () => {
    setIsOpen(true);
  };

  const handleClose = () => {
    setIsOpen(false);
  };

  const handleMinimize = () => {
    setIsOpen(false);
  };

  return (
    <>
      {/* Floating Button */}
      {!isOpen && (
        <div className="fixed bottom-6 right-6 z-50">
          <button
            onClick={handleOpen}
            className="relative group"
            aria-label={t('title')}
          >
            {/* Main button */}
            <div className="relative w-14 h-14 rounded-full bg-gradient-to-br from-luxury-gold to-luxury-gold-dark text-white shadow-lg shadow-luxury-gold/20 hover:shadow-luxury-gold/40 hover:scale-105 transition-all flex items-center justify-center">
              <MessageSquare size={24} />
            </div>

            {/* Tooltip */}
            <div className="absolute -top-10 left-1/2 -translate-x-1/2 px-3 py-1.5 rounded-lg bg-luxury-dark border border-luxury-gold/20 text-white text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity shadow-xl">
              {locale === 'zh' ? '礼宾服务在线' : 'Concierge Online'}
            </div>
          </button>
        </div>
      )}

      {/* Chat Panel */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 z-50 w-[380px] max-w-[calc(100vw-2rem)] h-[520px] max-h-[calc(100vh-6rem)] rounded-2xl bg-luxury-dark border border-luxury-gold/10 shadow-2xl flex flex-col overflow-hidden animate-slide-up-fade">
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 bg-luxury-dark border-b border-white/[0.06]">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-luxury-gold to-luxury-gold-dark flex items-center justify-center shadow-lg">
                  <Bot size={22} className="text-white" />
                </div>
                <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-400 border-2 border-luxury-dark" />
              </div>
              <div>
                <div className="text-white text-sm font-semibold leading-tight font-serif">
                  {locale === 'zh' ? '礼宾顾问' : 'Concierge'}
                </div>
                <div className="text-emerald-400 text-xs flex items-center gap-1 font-light">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  {locale === 'zh' ? '在线 · 随时为您服务' : 'Available · At your service'}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                onClick={() => setSoundEnabled(!soundEnabled)}
                className="p-1.5 rounded-lg text-white/30 hover:text-white hover:bg-white/5 transition-colors"
                title={soundEnabled ? 'Mute' : 'Unmute'}
              >
                {soundEnabled ? <Volume2 size={15} /> : <VolumeX size={15} />}
              </button>
              <button
                onClick={handleMinimize}
                className="p-1.5 rounded-lg text-white/30 hover:text-white hover:bg-white/5 transition-colors"
                aria-label={t('close')}
              >
                <Minimize2 size={15} />
              </button>
              <button
                onClick={handleClose}
                className="p-1.5 rounded-lg text-white/30 hover:text-red-400 hover:bg-white/5 transition-colors"
                aria-label={t('close')}
              >
                <X size={15} />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex items-start gap-2.5 ${msg.role === 'user' ? 'flex-row-reverse' : ''} animate-slide-up-fade`}
              >
                <div
                  className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 ${
                    msg.role === 'assistant'
                      ? 'bg-gradient-to-br from-luxury-gold to-luxury-gold-dark'
                      : 'bg-white/10'
                  }`}
                >
                  {msg.role === 'assistant' ? (
                    <Bot size={14} className="text-white" />
                  ) : (
                    <User size={14} className="text-white" />
                  )}
                </div>
                <div
                  className={`px-3.5 py-2.5 rounded-xl text-sm leading-relaxed max-w-[260px] ${
                    msg.role === 'assistant'
                      ? 'bg-white/5 text-white/80 border border-white/[0.06]'
                      : 'bg-luxury-gold/20 text-white'
                  }`}
                >
                  {msg.content}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex items-start gap-2.5">
                <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-luxury-gold to-luxury-gold-dark flex items-center justify-center flex-shrink-0">
                  <Bot size={14} className="text-white" />
                </div>
                <div className="px-4 py-3 rounded-xl bg-white/5 border border-white/[0.06]">
                  <div className="flex gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-white/20 animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-white/20 animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-white/20 animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-3 border-t border-white/[0.06] bg-luxury-dark">
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={t('placeholder')}
                disabled={loading}
                className="flex-1 px-4 py-2.5 bg-white/[0.04] border border-white/[0.08] rounded-xl text-sm text-white placeholder-white/20 focus:outline-none focus:border-luxury-gold/30 transition-colors"
              />
              <button
                onClick={handleSend}
                disabled={loading || !input.trim()}
                className="w-10 h-10 rounded-xl bg-gradient-to-r from-luxury-gold to-luxury-gold-dark text-white flex items-center justify-center hover:shadow-lg hover:shadow-luxury-gold/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex-shrink-0"
                aria-label={t('send')}
              >
                <Send size={16} />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
