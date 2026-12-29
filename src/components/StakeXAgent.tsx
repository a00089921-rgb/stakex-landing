"use client";

import { useState, useRef, useEffect, FormEvent } from "react";
import { retrieveContext } from "@/lib/stakex-rag";

interface Message {
  role: "user" | "assistant";
  text: string;
}

const QUICK_PROMPTS = [
  "What is the minimum deposit?",
  "How does the 4x target work?",
  "Tell me about the referral program",
  "Where is StakeX located?",
];

export default function StakeXAgent() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [apiKey, setApiKey] = useState(
    process.env.NEXT_PUBLIC_GEMINI_API_KEY || ""
  );
  const [showKeyInput, setShowKeyInput] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      text: "Hello! I am the StakeX AI Assistant. Ask me anything about our $10 minimum investment, 4x 24-month target, referral program, or security.",
    },
  ]);

  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, open]);

  const askGemini = async (question: string) => {
    const trimmed = question.trim();
    if (!trimmed || loading) return;

    setMessages((prev) => [...prev, { role: "user", text: trimmed }]);
    setInput("");
    setLoading(true);

    const chunks = retrieveContext(trimmed, 3);
    const contextText = chunks
      .map((c) => `[${c.topic}]: ${c.content}`)
      .join("\n");

    const activeKey = apiKey.trim();

    if (!activeKey) {
      // Grounded RAG fallback when no Gemini API key is configured
      const fallback = chunks.map((c) => c.content).join(" ");
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: `${fallback}\n\n(Tip: Add your Google Gemini API key via the key icon above for live Gemini 2.5 Flash responses.)`,
        },
      ]);
      setLoading(false);
      return;
    }

    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${encodeURIComponent(
          activeKey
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
                    text: `You are the official StakeX AI Assistant. Answer the user's question concisely, professionally, and accurately using ONLY the provided StakeX knowledge base context.\n\nContext:\n${contextText}\n\nUser Question: ${trimmed}`,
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
        "Sorry, I could not generate a response. Please check your Gemini API key.";

      setMessages((prev) => [...prev, { role: "assistant", text: reply }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: "Network error while contacting Google Gemini. Please try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    askGemini(input);
  };

  return (
    <div className="ai-widget-root">
      {open && (
        <section className="ai-panel" aria-label="StakeX AI Assistant">
          <div className="ai-panel-header">
            <div>
              <div className="ai-panel-title">StakeX AI</div>
              <div className="ai-panel-sub">Gemini RAG Assistant</div>
            </div>
            <div className="ai-panel-controls">
              <button
                type="button"
                className="ai-icon-btn"
                title="Configure Gemini API Key"
                onClick={() => setShowKeyInput((v) => !v)}
                aria-label="Configure Gemini API Key"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"/></svg>
              </button>
              <button
                type="button"
                className="ai-icon-btn"
                title="Close"
                onClick={() => setOpen(false)}
                aria-label="Close AI Assistant"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
              </button>
            </div>
          </div>

          {showKeyInput && (
            <div className="ai-key-bar">
              <input
                type="password"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder="Paste Google Gemini API Key..."
                aria-label="Google Gemini API Key"
              />
            </div>
          )}

          <div className="ai-messages" ref={listRef}>
            {messages.map((m, idx) => (
              <div key={idx} className={`ai-msg ai-msg-${m.role}`}>
                {m.text}
              </div>
            ))}
            {loading && <div className="ai-msg ai-msg-assistant">Thinking...</div>}
          </div>

          <div className="ai-chips">
            {QUICK_PROMPTS.map((q) => (
              <button
                key={q}
                type="button"
                className="ai-chip"
                onClick={() => askGemini(q)}
              >
                {q}
              </button>
            ))}
          </div>

          <form className="ai-input-row" onSubmit={handleSubmit}>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about StakeX..."
              aria-label="Ask StakeX AI"
            />
            <button type="submit" className="btn btn-primary" disabled={loading}>
              Send
            </button>
          </form>
        </section>
      )}

      <button
        type="button"
        className="ai-fab"
        onClick={() => setOpen((v) => !v)}
        aria-label="Open StakeX AI Assistant"
      >
        <span className="ai-fab-orb" aria-hidden="true">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3z"/></svg>
        </span>
        <span className="ai-fab-label">Ask StakeX AI</span>
        <span className="ai-fab-dot" aria-hidden="true" />
      </button>
    </div>
  );
}
