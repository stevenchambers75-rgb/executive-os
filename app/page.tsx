"use client";

import { useState } from 'react';
import { FOUNDER_OPENING } from './lib/system-prompt';

type Message = {
  role: 'user' | 'assistant';
  content: string;
};

export default function HomePage() {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: FOUNDER_OPENING }
  ]);
  const [input, setInput] = useState('');
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);

  async function send() {
    const userText = input.trim();
    if (!userText || loading) return;

    const adminCode = code;
    setMessages(m => [...m, { role: 'user', content: userText }]);
    setInput('');
    setCode('');
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userText, adminCode })
      });
      const data = await res.json().catch(() => ({}));
      const reply = data.reply || data.error || 'No reply returned.';
      setMessages(m => [...m, { role: 'assistant', content: reply }]);
    } catch {
      setMessages(m => [
        ...m,
        {
          role: 'assistant',
          content: 'Chat is not connected yet. Finish the API and database steps first.'
        }
      ]);
    }

    setLoading(false);
  }

  return (
    <main className="min-h-screen bg-[#0A0A0B] text-[#EDEDED]">
      <header className="border-b border-[#1E1E1E] px-5 py-4 flex items-center justify-between">
        <div>
          <div className="font-mono text-xs uppercase tracking-widest">Executive OS v3.1</div>
          <div className="font-mono text-[10px] uppercase opacity-50 mt-1">
            Two-Tier • Code-Gated • P1-P6 Non-Overridable
          </div>
        </div>
        <a href="/admin" className="bg-[#1A1A1A] border border-[#222] px-3 py-2 rounded text-[11px] font-mono uppercase">
          Admin
        </a>
      </header>

      <section className="max-w-3xl mx-auto p-5 space-y-4">
        {messages.map((m, i) => (
          <div key={i} className="bg-[#0F0F0F] border border-[#1E1E1E] rounded-lg p-4">
            <div className="font-mono text-[10px] uppercase opacity-50 mb-2">
              {m.role === 'user' ? 'Founder' : 'AI CEO'}
            </div>
            <div className="text-sm leading-6 whitespace-pre-wrap">{m.content}</div>
          </div>
        ))}

        <div className="bg-[#0F0F0F] border border-[#1E1E1E] rounded-lg p-4 space-y-3">
          <textarea
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder="Tell the AI CEO what to do..."
            className="w-full bg-[#111] border border-[#222] rounded p-3 text-sm min-h-[96px]"
          />
          <input
            value={code}
            onChange={e => setCode(e.target.value)}
            type="password"
            placeholder="Admin approval code - only for Tier B execution"
            className="w-full bg-[#111] border border-[#222] rounded p-3 text-sm"
          />
          <button
            onClick={send}
            disabled={loading}
            className="w-full bg-white text-black rounded py-3 font-mono text-xs uppercase disabled:opacity-50"
          >
            {loading ? 'Working...' : 'Send'}
          </button>
        </div>
      </section>
    </main>
  );
}
