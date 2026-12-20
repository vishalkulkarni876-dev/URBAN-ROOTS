'use client';

import React, { useState, useRef, useEffect } from 'react';
import { X, Send, Bot, User, Sparkles } from 'lucide-react';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

const suggestedQueries = [
  'What is VISHAL K K SAGAR’s umbrella message?',
  'What did VISHAL K K SAGAR learn from Steve Jobs’ speech?',
  'Explain Barrett’s five audience questions',
  'What are VISHAL K K SAGAR’s MBA career goals?',
  'How was Assignment 3 designed?',
];

export function ExecutiveChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: `Welcome. I am VISHAL K K SAGAR's Executive Portfolio Assistant. Whether you are a recruiter reviewing his leadership stance, a faculty member assessing SB5111 Assignment 3, or a peer, ask me anything about his Message House, coursework, or reflections.`,
    },
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  const handleSend = async (queryToSend?: string) => {
    const text = queryToSend || input;
    if (!text.trim() || loading) return;

    const newMessages: Message[] = [...messages, { role: 'user', content: text }];
    setMessages(newMessages);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          history: newMessages,
        }),
      });

      const data = await res.json();
      if (data.reply) {
        setMessages([...newMessages, { role: 'assistant', content: data.reply }]);
      } else {
        setMessages([
          ...newMessages,
          {
            role: 'assistant',
            content:
              'Thank you for your inquiry. Please explore the Business Communication (SB5111) dossier for full details on assignments, artefacts, and executive reflections.',
          },
        ]);
      }
    } catch (err) {
      console.error(err);
      setMessages([
        ...newMessages,
        {
          role: 'assistant',
          content:
            'I encountered a brief connection issue, but VISHAL K K SAGAR’s complete portfolio is accessible via the navigation above.',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Floating Concierge Button */}
      {!isOpen && (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 z-40 flex items-center gap-2.5 px-5 py-3 bg-[#102522] hover:bg-[#16423C] text-[#FAF8F4] border border-[#D4AF6A]/40 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 focus:outline-none"
          aria-label="Open Portfolio AI Concierge"
        >
          <Sparkles className="w-4 h-4 text-[#D4AF6A]" />
          <span className="text-xs font-semibold tracking-wide">Ask Portfolio Concierge</span>
        </button>
      )}

      {/* Concierge Panel */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 z-50 w-[92vw] sm:w-[420px] max-h-[600px] h-[540px] bg-white border border-[#D3CBB9] rounded-2xl shadow-2xl flex flex-col overflow-hidden">
          {/* Header */}
          <div className="bg-[#102522] text-[#FAF8F4] px-5 py-4 flex items-center justify-between border-b border-[#D4AF6A]/25">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#17332F] border border-[#D4AF6A]/45 flex items-center justify-center text-[#D4AF6A]">
                <Bot className="w-4 h-4" />
              </div>
              <div>
                <h4 className="font-serif text-base font-semibold text-[#FAF8F4] leading-none">
                  Executive Concierge
                </h4>
                <p className="text-[11px] font-mono text-[#A8BDB8] mt-1">
                  SB5111 · Candidate Guide
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="p-1.5 text-[#A8BDB8] hover:text-white rounded-md transition-colors"
              aria-label="Close Concierge"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Suggested Prompts */}
          <div className="p-2.5 bg-[#FAF8F4] border-b border-[#E5DFD3] flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {suggestedQueries.map((q, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleSend(q)}
                disabled={loading}
                className="whitespace-nowrap px-3 py-1 text-[11px] font-medium bg-white text-[#14191F] border border-[#E5DFD3] hover:border-[#A67C37] hover:text-[#16423C] rounded-full transition-colors shrink-0"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Messages */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3.5 bg-[#FAF8F4]/55">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex gap-2.5 ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {m.role === 'assistant' && (
                  <div className="w-6 h-6 rounded-full bg-[#102522] text-[#D4AF6A] flex items-center justify-center shrink-0 mt-1">
                    <Bot className="w-3.5 h-3.5" />
                  </div>
                )}
                <div
                  className={`max-w-[82%] p-3.5 text-xs leading-relaxed rounded-xl ${
                    m.role === 'user'
                      ? 'bg-[#16423C] text-[#FAF8F4] rounded-br-xs'
                      : 'bg-white text-[#14191F] border border-[#E5DFD3] shadow-2xs rounded-bl-xs'
                  }`}
                >
                  {m.content}
                </div>
                {m.role === 'user' && (
                  <div className="w-6 h-6 rounded-full bg-[#F3EFE6] border border-[#D3CBB9] text-[#14191F] flex items-center justify-center shrink-0 mt-1">
                    <User className="w-3.5 h-3.5" />
                  </div>
                )}
              </div>
            ))}
            {loading && (
              <div className="flex gap-2.5 items-center text-xs text-[#6E7782] italic p-2">
                <Bot className="w-4 h-4 animate-bounce text-[#16423C]" />
                <span>Composing response with executive clarity...</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="p-3 bg-white border-t border-[#E5DFD3] flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about VISHAL K K SAGAR or SB5111..."
              className="flex-1 px-3.5 py-2 text-xs bg-[#FAF8F4] border border-[#E5DFD3] rounded-full text-[#14191F] focus:outline-none focus:border-[#16423C] focus:bg-white"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="p-2.5 bg-[#16423C] hover:bg-[#1E564E] text-[#FAF8F4] rounded-full transition-colors disabled:opacity-40"
              aria-label="Send Message"
            >
              <Send className="w-3.5 h-3.5 text-[#D4AF6A]" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
