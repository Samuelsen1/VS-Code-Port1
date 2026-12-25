'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { Send, X } from 'lucide-react';
import { useLanguage } from '../lib/LanguageContext';

const INTRO_KEY = 'portfolio-ai-intro-seen';
const INTRO_MS = 8000;
const INTRO_COLLAPSE_MS = 280;

function sanitizeHtml(html) {
  if (typeof html !== 'string') return '';
  return html
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
    .replace(/<iframe\b[^>]*>[\s\S]*?<\/iframe>/gi, '')
    .replace(/\s+on\w+\s*=\s*["'][^"']*["']/gi, '')
    .replace(/\s+on\w+\s*=\s*[^\s>]+/gi, '');
}

function formatMessage(text) {
  if (!text) return '';
  let formatted = String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
  formatted = formatted.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  formatted = formatted.replace(/\n/g, '<br />');
  return sanitizeHtml(formatted);
}

function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function markIntroSeen() {
  try {
    localStorage.setItem(INTRO_KEY, '1');
  } catch {
    // Ignore private-mode storage failures; greeting still dismisses for this visit.
  }
}

export default function ChatWidget() {
  const { language, t, ready } = useLanguage();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([]);
  const [introVisible, setIntroVisible] = useState(false);
  const [introLeaving, setIntroLeaving] = useState(false);
  const endRef = useRef(null);
  const inputRef = useRef(null);
  const introTimerRef = useRef(null);
  const introCollapseRef = useRef(null);

  useEffect(() => {
    if (open && messages.length === 0) {
      setMessages([{ role: 'assistant', content: t.chat.greeting }]);
    }
  }, [open, language, messages.length, t.chat.greeting]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [messages, loading]);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 120);
  }, [open]);

  const hideIntro = useCallback((persist) => {
    if (introTimerRef.current) {
      clearTimeout(introTimerRef.current);
      introTimerRef.current = null;
    }
    if (persist) markIntroSeen();
    if (prefersReducedMotion()) {
      setIntroLeaving(false);
      setIntroVisible(false);
      return;
    }
    setIntroLeaving(true);
    if (introCollapseRef.current) clearTimeout(introCollapseRef.current);
    introCollapseRef.current = setTimeout(() => {
      setIntroVisible(false);
      setIntroLeaving(false);
      introCollapseRef.current = null;
    }, INTRO_COLLAPSE_MS);
  }, []);

  useEffect(() => {
    if (!ready) return undefined;
    let seen = false;
    try {
      seen = localStorage.getItem(INTRO_KEY) === '1';
    } catch {
      seen = false;
    }
    if (seen) return undefined;
    markIntroSeen();
    setIntroVisible(true);
    introTimerRef.current = setTimeout(() => hideIntro(true), INTRO_MS);
    return () => {
      if (introTimerRef.current) clearTimeout(introTimerRef.current);
      if (introCollapseRef.current) clearTimeout(introCollapseRef.current);
    };
  }, [ready, hideIntro]);

  useEffect(() => {
    if (!introVisible) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') hideIntro(true);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [introVisible, hideIntro]);

  useEffect(() => {
    if (open && introVisible) hideIntro(true);
  }, [open, introVisible, hideIntro]);

  const send = async (e) => {
    e?.preventDefault?.();
    const text = input.trim();
    if (!text || loading) return;
    setInput('');
    const next = [...messages, { role: 'user', content: text }];
    setMessages(next);
    setLoading(true);
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text, language, history: next.slice(0, -1) }),
      });
      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: data.response || data.error || 'Sorry, something went wrong.' },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content:
            language === 'de'
              ? 'Entschuldigung, ein Fehler ist aufgetreten.'
              : 'Sorry, something went wrong.',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {introVisible && !open && (
        <div
          className={`chat-intro ${introLeaving ? 'is-leaving' : ''}`}
          role="status"
          aria-live="polite"
          aria-atomic="true"
        >
          <p>{t.chat.intro}</p>
          <button
            type="button"
            className="chat-intro-dismiss"
            onClick={() => hideIntro(true)}
            aria-label={t.chat.introDismiss}
          >
            <X className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      )}

      <button
        type="button"
        className={`chat-fab ${open ? 'chat-fab-open' : ''}`}
        onClick={() => setOpen((v) => !v)}
        aria-label={t.chat.open}
        aria-expanded={open}
      >
        {open ? (
          <X className="w-5 h-5" />
        ) : (
          <img
            src="/images/general-fab.png?v=8"
            alt=""
            width="56"
            height="56"
            className="chat-fab-logo"
            decoding="async"
          />
        )}
      </button>

      {open && (
        <div className="chat-panel" role="dialog" aria-label={t.chat.title}>
          <div className="chat-panel-head">
            <div className="chat-panel-title">
              <img
                src="/images/general-fab.png?v=8"
                alt=""
                width="36"
                height="36"
                className="chat-panel-logo"
                decoding="async"
              />
              <div>
                <p className="chat-panel-kicker">General</p>
                <h3>{t.chat.title}</h3>
              </div>
            </div>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close">
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="chat-panel-body">
            {messages.map((m, i) => (
              <div key={i} className={`chat-bubble ${m.role}`}>
                <div dangerouslySetInnerHTML={{ __html: formatMessage(m.content) }} />
              </div>
            ))}
            {loading && <div className="chat-bubble assistant chat-typing">…</div>}
            <div ref={endRef} />
          </div>
          <form className="chat-panel-form" onSubmit={send}>
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t.chat.placeholder}
              aria-label={t.chat.placeholder}
            />
            <button type="submit" disabled={loading || !input.trim()} aria-label={t.chat.send}>
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
