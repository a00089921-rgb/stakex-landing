"use client";

import { useState, useRef, useEffect, FormEvent } from "react";
import { retrieveContext } from "@/lib/stakex-rag";

interface Message {
  role: "user" | "assistant";
  text: string;
}

const QUICK_PROMPTS = [
  "Minimum deposit?",
  "4x 24-month target?",
  "Referral rewards?",
  "Security & custody?",
];

export default function StakeXAgent() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);

  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, loading, open]);

  const askAgent = async (question: string) => {
    const trimmed = question.trim();
    if (!trimmed || loading) return;

    setMessages((prev) => [...prev, { role: "user", text: trimmed }]);
    setInput("");
    setLoading(true);

    const chunks = retrieveContext(trimmed, 3);
    const contextText = chunks
      .map((c) => `[${c.topic}]: ${c.content}`)
      .join("\n");

    const apiKey = (process.env.NEXT_PUBLIC_GEMINI_API_KEY || "").trim();

    if (!apiKey) {
      const lower = trimmed.toLowerCase();
      if (/^(hi|hello|hey|hii|namaste|hola)\b/.test(lower)) {
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            text: "Hello! Welcome to StakeX. How can I assist you with our $10 minimum investment, 4x 24-month target, or referral program today?",
          },
        ]);
      } else {
        const best = chunks[0]?.content || "I can help with StakeX plans, returns, referrals, and security.";
        setMessages((prev) => [...prev, { role: "assistant", text: best }]);
      }
      setLoading(false);
      return;
    }

    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${encodeURIComponent(
          apiKey
        )}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [
              {
                role: "user",
                parts: [
                  {
                    text: `You are StakeX Intelligence, a refined, institutional-grade AI advisor for StakeX. Answer concisely, clearly, and professionally using ONLY the provided StakeX knowledge base.\n\nContext:\n${contextText}\n\nUser Question: ${trimmed}`,
                  },
                ],
              },
            ],
          }),
        }
      );

      const data = await res.json();
      const reply =
        data?.candidates?.[0]?.content?.parts?.[0]?.text ||
        chunks.map((c) => c.content).join(" ");

      setMessages((prev) => [...prev, { role: "assistant", text: reply }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", text: chunks.map((c) => c.content).join(" ") },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    askAgent(input);
  };

  return (
    <div className="ai-widget-root">
      {open && (
        <section className="ai-panel" aria-label="StakeX Intelligence">
          <div className="ai-panel-header">
            <div className="ai-header-brand">
              <span className="ai-header-dot" aria-hidden="true" />
              <div>
                <div className="ai-panel-title">StakeX</div>
                <div className="ai-panel-sub">Online</div>
              </div>
            </div>
            <button
              type="button"
              className="ai-icon-btn"
              title="Close"
              onClick={() => setOpen(false)}
              aria-label="Close StakeX Intelligence"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>
          </div>

          <div className="ai-messages" ref={listRef}>
            {messages.length === 0 ? (
              <div className="ai-empty-state">
                <div className="ai-empty-badge" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3z"/></svg>
                </div>
                <h3>How can I help you today?</h3>
                <p>Ask about our $10 entry, 4x 24-month target, or referral program.</p>
                <div className="ai-prompt-grid">
                  {QUICK_PROMPTS.map((q) => (
                    <button
                      key={q}
                      type="button"
                      className="ai-prompt-card"
                      onClick={() => askAgent(q)}
                    >
                      <span>{q}</span>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <>
                {messages.map((m, idx) => (
                  <div key={idx} className={`ai-msg ai-msg-${m.role}`}>
                    {m.text}
                  </div>
                ))}
                {loading && (
                  <div className="ai-msg ai-msg-assistant ai-typing">
                    <span></span><span></span><span></span>
                  </div>
                )}
              </>
            )}
          </div>

          <form className="ai-composer-wrap" onSubmit={handleSubmit}>
            <div className="ai-composer">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Message StakeX..."
                aria-label="Message StakeX"
              />
              <button
                type="submit"
                className="ai-send-btn"
                disabled={loading || !input.trim()}
                aria-label="Send message"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/></svg>
              </button>
            </div>
          </form>
        </section>
      )}

      <button
        type="button"
        className="ai-fab"
        onClick={() => setOpen((v) => !v)}
        aria-label="Open StakeX Intelligence"
        title="StakeX Intelligence"
      >
        <span className="ai-fab-ring" aria-hidden="true" />
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3z" />
        </svg>
        <span className="ai-fab-dot" aria-hidden="true" />
      </button>
    </div>
  );
}
