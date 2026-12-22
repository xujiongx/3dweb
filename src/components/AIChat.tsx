import { useState, useRef, useEffect } from 'react';
import { projects } from '../data/projects';
import './AIChat.css';

interface Message {
  role: 'user' | 'assistant';
  text: string;
}

const SUGGESTIONS = [
  'Show me a fun project',
  'Any XR experiences?',
  'Projects for crypto clients',
];

function findProjects(query: string) {
  const q = query.toLowerCase();
  const keywords: Record<string, string[]> = {
    fun: ['interactive', 'games'],
    crypto: ['websites'],
    xr: ['xr'],
    vr: ['xr'],
    game: ['games'],
    install: ['installations'],
    multiplayer: ['multiplayer'],
    google: ['google'],
    porter: ['porter'],
    chrome: ['chrome'],
    'air force': ['air force'],
  };

  for (const [key, cats] of Object.entries(keywords)) {
    if (q.includes(key)) {
      const matched = projects.filter(
        (p) =>
          cats.some((c) => p.category.includes(c)) ||
          p.client.toLowerCase().includes(key) ||
          p.title.toLowerCase().includes(key),
      );
      if (matched.length) return matched;
    }
  }

  if (q.includes('all') || q.includes('everything')) return projects;
  return projects.slice(0, 2);
}

function generateResponse(query: string): string {
  const matched = findProjects(query);
  if (matched.length === 0) {
    return "I couldn't find exact matches, but here are some highlights from our portfolio!";
  }
  const names = matched.map((p) => `**${p.title}** (${p.client})`).join(', ');
  return `Great choice! I'd recommend checking out: ${names}. Scroll down to the Work section to explore them.`;
}

export function AIChat({ onNavigate }: { onNavigate: (section: string) => void }) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      text: "Hi! I'm your guide. Ask me to show you projects — try \"Show me a fun project\" or \"Any XR work?\"",
    },
  ]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const send = (text: string) => {
    if (!text.trim()) return;
    setMessages((prev) => [...prev, { role: 'user', text }]);
    setInput('');

    setTimeout(() => {
      const response = generateResponse(text);
      setMessages((prev) => [...prev, { role: 'assistant', text: response }]);
      onNavigate('work');
    }, 600);
  };

  return (
    <div className={`ai-chat ${open ? 'open' : ''}`}>
      {open && (
        <div className="ai-chat-panel">
          <div className="ai-chat-header">
            <span className="ai-chat-dot" />
            AI Guide
            <button className="ai-chat-close" onClick={() => setOpen(false)}>
              ×
            </button>
          </div>

          <div className="ai-chat-messages">
            {messages.map((msg, i) => (
              <div key={i} className={`ai-msg ai-msg-${msg.role}`}>
                {msg.text.split('**').map((part, j) =>
                  j % 2 === 1 ? <strong key={j}>{part}</strong> : part,
                )}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          <div className="ai-chat-suggestions">
            {SUGGESTIONS.map((s) => (
              <button key={s} onClick={() => send(s)}>
                {s}
              </button>
            ))}
          </div>

          <form
            className="ai-chat-input"
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about our work..."
            />
            <button type="submit">→</button>
          </form>
        </div>
      )}

      <button className="ai-chat-toggle" onClick={() => setOpen(!open)}>
        {open ? '×' : '✦'}
      </button>
    </div>
  );
}
