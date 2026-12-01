import { useEffect, useRef, useState } from 'react';
import { Loader2, RotateCcw, Send, X } from 'lucide-react';
import { QUICK_AI_PROMPTS } from '../data/ecovoltData';

const WEBHOOK_URL =
  'https://otomasi-n8n.a8dekd.easypanel.host/webhook/ecovolt-chat';
const SESSION_ID = 'tamu-web-1';

interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  isError?: boolean;
  retryPayload?: string;
}

interface FloatingChatWidgetProps {
  isOpen: boolean;
  onToggle: () => void;
  onClose: () => void;
  queuedPrompt: { id: number; text: string } | null;
  onQueuedPromptHandled: () => void;
}

const INITIAL_MESSAGE: ChatMessage = {
  id: 'welcome-msg',
  sender: 'ai',
  text: 'Halo! Saya Asisten AI EcoTech dari EcoVolt.id. Tanyakan tips hemat listrik, simulasi panel surya, atau cara pesan produk teknologi hijau kami.',
};

function extractWebhookReply(data: unknown): string | null {
  if (typeof data === 'string' && data.trim().length > 0) {
    return data.trim();
  }

  if (Array.isArray(data) && data.length > 0) {
    return extractWebhookReply(data[0]);
  }

  if (data && typeof data === 'object') {
    const record = data as Record<string, unknown>;
    const candidate =
      record.reply ?? record.output ?? record.text ?? record.message;
    if (typeof candidate === 'string' && candidate.trim().length > 0) {
      return candidate.trim();
    }
  }

  return null;
}

function renderFormattedMessage(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={index} className="font-semibold text-slate-950">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <span key={index}>{part}</span>;
  });
}

export function FloatingChatWidget({
  isOpen,
  onToggle,
  onClose,
  queuedPrompt,
  onQueuedPromptHandled,
}: FloatingChatWidgetProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const lastHandledPromptIdRef = useRef<number | null>(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
      window.setTimeout(() => {
        inputRef.current?.focus();
      }, 120);
    }
  }, [isOpen, messages, isLoading]);

  const sendMessageToWebhook = async (rawText: string) => {
    const pesanPengunjung = rawText.trim();
    if (!pesanPengunjung || isLoading) return;

    const userMsgId = `user-${Date.now()}`;
    setMessages((prev) => [
      ...prev,
      { id: userMsgId, sender: 'user', text: pesanPengunjung },
    ]);
    setInputValue('');
    setIsLoading(true);

    try {
      const response = await fetch(WEBHOOK_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          chatInput: pesanPengunjung,
          sessionId: SESSION_ID,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const rawBody = await response.text();
      let replyText: string | null = null;

      if (rawBody.trim()) {
        try {
          const parsed = JSON.parse(rawBody);
          replyText = extractWebhookReply(parsed);
        } catch {
          replyText = rawBody.trim();
        }
      }

      if (!replyText) {
        throw new Error('Respons server kosong');
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `ai-${Date.now()}`,
          sender: 'ai',
          text: replyText,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          sender: 'ai',
          text: 'Maaf, koneksi ke server AI EcoTech sedang mengalami kendala. Silakan coba kirim ulang pesan Anda.',
          isError: true,
          retryPayload: pesanPengunjung,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (
      isOpen &&
      queuedPrompt &&
      queuedPrompt.id !== lastHandledPromptIdRef.current
    ) {
      lastHandledPromptIdRef.current = queuedPrompt.id;
      onQueuedPromptHandled();
      void sendMessageToWebhook(queuedPrompt.text);
    }
  }, [isOpen, queuedPrompt, onQueuedPromptHandled]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void sendMessageToWebhook(inputValue);
  };

  const handleRetry = (payload: string) => {
    void sendMessageToWebhook(payload);
  };

  return (
    <div className="fixed right-4 bottom-4 z-50 flex flex-col items-end sm:right-6 sm:bottom-6">
      {/* Floating Chat Box */}
      {isOpen && (
        <section
          aria-label="Kotak Chat AI EcoTech"
          className="mb-3 flex h-[min(520px,calc(100vh-6.5rem))] w-[min(370px,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-emerald-950/15 bg-white shadow-2xl"
        >
          {/* Chat Header */}
          <div className="flex items-center justify-between gap-3 bg-emerald-900 px-4 py-3.5 text-white">
            <div>
              <h2 className="font-display text-base font-bold leading-tight text-white">
                Asisten AI EcoTech
              </h2>
              <p className="mt-0.5 text-xs text-emerald-200">
                EcoVolt.id · Konsultasi Hemat Energi &amp; Produk
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup kotak chat AI"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-emerald-100 transition-colors hover:bg-emerald-800 hover:text-white"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* Messages Scroll Area */}
          <div className="flex-1 space-y-3.5 overflow-y-auto bg-[#F8FAF9] px-4 py-4">
            {messages.map((msg) => {
              const isUser = msg.sender === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-wrap ${
                      isUser
                        ? 'rounded-br-sm bg-emerald-700 text-white'
                        : msg.isError
                          ? 'rounded-bl-sm border border-amber-300 bg-amber-50 text-amber-950'
                          : 'rounded-bl-sm border border-slate-200/80 bg-white text-slate-800'
                    }`}
                  >
                    {isUser ? msg.text : renderFormattedMessage(msg.text)}
                  </div>

                  {msg.isError && msg.retryPayload && (
                    <button
                      type="button"
                      onClick={() => handleRetry(msg.retryPayload!)}
                      disabled={isLoading}
                      className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800 hover:text-emerald-950 disabled:opacity-50"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      Coba kirim ulang
                    </button>
                  )}
                </div>
              );
            })}

            {/* Quick Starter Prompts on Fresh Session */}
            {messages.length === 1 && !isLoading && (
              <div className="pt-1">
                <p className="mb-2 text-xs font-medium text-slate-500">
                  Pertanyaan cepat:
                </p>
                <div className="flex flex-col gap-1.5">
                  {QUICK_AI_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => void sendMessageToWebhook(prompt)}
                      className="w-fit rounded-xl border border-emerald-200 bg-white px-3 py-2 text-left text-xs font-medium text-emerald-900 transition-colors hover:border-emerald-400 hover:bg-emerald-50"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Loading Indicator */}
            {isLoading && (
              <div className="flex items-start">
                <div className="inline-flex items-center gap-2 rounded-2xl rounded-bl-sm border border-slate-200/80 bg-white px-3.5 py-2.5 text-xs font-medium text-slate-600">
                  <Loader2
                    className="h-3.5 w-3.5 animate-spin text-emerald-600"
                    aria-hidden="true"
                  />
                  EcoTech AI sedang mengetik...
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input Form */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-slate-200 bg-white p-3"
          >
            <input
              ref={inputRef}
              type="text"
              value={inputValue}
              onChange={(event) => setInputValue(event.target.value)}
              placeholder="Tulis pertanyaan Anda..."
              disabled={isLoading}
              aria-label="Ketik pesan untuk AI EcoTech"
              className="min-h-10 flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:bg-white focus:outline-none disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={isLoading || !inputValue.trim()}
              className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-xl bg-emerald-700 px-4 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-emerald-800 disabled:cursor-not-allowed disabled:bg-slate-300"
            >
              <span>Kirim</span>
              <Send className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </form>
        </section>
      )}

      {/* Floating Round Trigger Button */}
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Tutup chat AI EcoTech' : 'Buka chat AI EcoTech'}
        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-amber-300/60 bg-emerald-800 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-950/25 whitespace-nowrap transition-transform duration-150 hover:-translate-y-0.5 hover:bg-emerald-900 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2"
      >
        <span>💬 Tanya AI EcoTech</span>
      </button>
    </div>
  );
}
