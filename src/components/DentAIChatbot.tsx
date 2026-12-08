"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Bot, RotateCcw, Send, Sparkles, X } from "lucide-react";
import { getDentAiResponse, type DentAiCta } from "@/data/dentAiKnowledge";

interface ChatMessage {
  id: string;
  sender: "bot" | "user";
  text: string;
  cta?: DentAiCta;
  followUps?: string[];
}

const PROMPT_DISMISSED_KEY = "dentai_prompt_dismissed";

const INITIAL_MESSAGE: ChatMessage = {
  id: "welcome",
  sender: "bot",
  text: "Hello! I'm DentAI, your Global Dent Aids OEM assistant. Ask me anything about our 1.5M/day production, Zahoransky machinery, 26 export markets, 99% eco-friendly birch brushes, leadership, CSR, or requesting OEM samples.",
  followUps: [
    "How can I get a sample?",
    "Daily capacity & machinery",
    "Export countries",
    "Certifications & awards",
  ],
};

export default function DentAIChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [showPrompt, setShowPrompt] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const isOpenRef = useRef(false);

  useEffect(() => {
    isOpenRef.current = isOpen;
  }, [isOpen]);

  // Show the discovery pop-up once per session after a short 2s delay
  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(PROMPT_DISMISSED_KEY) === "1") {
        return;
      }
    } catch {
      // Ignore storage access restrictions
    }

    const timer = window.setTimeout(() => {
      if (!isOpenRef.current) {
        setShowPrompt(true);
      }
    }, 2000);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isTyping, isOpen]);

  function dismissPrompt() {
    setShowPrompt(false);
    try {
      window.sessionStorage.setItem(PROMPT_DISMISSED_KEY, "1");
    } catch {
      // Ignore storage access restrictions
    }
  }

  function handleOpenFromPrompt() {
    dismissPrompt();
    setIsOpen(true);
  }

  function handleToggleLauncher() {
    if (!isOpen) {
      dismissPrompt();
    }
    setIsOpen((prev) => !prev);
  }

  function sendQuery(text: string) {
    const trimmed = text.trim();
    if (!trimmed || isTyping) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: "user",
      text: trimmed,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    window.setTimeout(() => {
      const reply = getDentAiResponse(trimmed);
      const botMsg: ChatMessage = {
        id: `b-${Date.now()}`,
        sender: "bot",
        text: reply.text,
        cta: reply.cta,
        followUps: reply.followUps,
      };
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 240);
  }

  function handleFormSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    sendQuery(input);
  }

  function handleReset() {
    setMessages([INITIAL_MESSAGE]);
    setInput("");
    setIsTyping(false);
  }

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end sm:bottom-6 sm:right-6">
      {/* Proactive Discovery Pop-Up */}
      {showPrompt && !isOpen && (
        <div
          role="region"
          aria-label="DentAI assistant introduction"
          className="relative mb-3 w-[min(calc(100vw-2rem),300px)] rounded-2xl border border-teal-brand/35 bg-white p-4 shadow-2xl"
        >
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-navy text-lime-brand">
                <Bot className="h-4 w-4" />
              </span>
              <p className="text-xs font-bold text-navy">
                Need help? Try DentAI
              </p>
            </div>
            <button
              type="button"
              onClick={dismissPrompt}
              aria-label="Dismiss DentAI prompt"
              className="rounded-md p-1 text-slate-400 transition-colors hover:bg-slate-100 hover:text-navy"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>

          <p className="mt-2 text-xs leading-relaxed text-slate-600">
            Ask instant questions about our 1.5M/day OEM capacity, 26 export
            markets, FSC™ eco brushes, or how to request samples.
          </p>

          <div className="mt-3 flex items-center gap-2">
            <button
              type="button"
              onClick={handleOpenFromPrompt}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-teal-dark px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-navy"
            >
              Ask DentAI
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={dismissPrompt}
              className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-navy"
            >
              No thanks
            </button>
          </div>

          {/* Speech-bubble pointer toward DentAI launcher */}
          <span
            aria-hidden="true"
            className="absolute -bottom-1.5 right-7 h-3 w-3 rotate-45 border-b border-r border-teal-brand/35 bg-white"
          />
        </div>
      )}

      {/* Expanded DentAI Chat Panel */}
      {isOpen && (
        <div
          role="dialog"
          aria-label="DentAI Assistant"
          className="mb-3 flex h-[min(76vh,540px)] w-[calc(100vw-2rem)] max-w-[390px] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
        >
          {/* Header */}
          <div className="flex items-center justify-between gap-2 bg-navy px-4 py-3.5 text-white">
            <div className="flex items-center gap-2.5">
              <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-teal-brand text-white">
                <Bot className="h-5 w-5" />
                <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-navy bg-lime-brand" />
              </div>
              <div className="leading-tight">
                <p className="flex items-center gap-1.5 text-sm font-bold">
                  DentAI
                  <span className="rounded bg-lime-brand/20 px-1.5 py-0.5 text-[10px] font-semibold text-lime-brand">
                    OEM Specialist
                  </span>
                </p>
                <p className="text-[11px] text-slate-300">
                  Fact-locked to Global Dent Aids data
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handleReset}
                className="rounded-lg p-1.5 text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
                aria-label="Reset DentAI conversation"
                title="Reset chat"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="rounded-lg p-1.5 text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
                aria-label="Close DentAI"
                title="Close"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Messages Feed */}
          <div className="flex-1 space-y-3.5 overflow-y-auto bg-surface p-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.sender === "user" ? "items-end" : "items-start"
                }`}
              >
                <div
                  className={`max-w-[88%] whitespace-pre-line rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                    msg.sender === "user"
                      ? "rounded-br-sm bg-navy text-white"
                      : "rounded-bl-sm border border-slate-200 bg-white text-slate-800 shadow-xs"
                  }`}
                >
                  {msg.text}

                  {msg.cta && (
                    <div className="mt-2.5 border-t border-slate-100 pt-2.5">
                      <Link
                        href={msg.cta.href}
                        onClick={() => {
                          if (
                            typeof window !== "undefined" &&
                            window.innerWidth < 768
                          ) {
                            setIsOpen(false);
                          }
                        }}
                        className="inline-flex items-center gap-1.5 rounded-md bg-teal-dark px-3 py-1.5 text-[11px] font-semibold text-white transition-colors hover:bg-navy"
                      >
                        {msg.cta.label}
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  )}
                </div>

                {msg.followUps && msg.followUps.length > 0 && (
                  <div className="mt-2 flex max-w-[95%] flex-wrap gap-1.5">
                    {msg.followUps.map((chip) => (
                      <button
                        key={`${msg.id}-${chip}`}
                        type="button"
                        onClick={() => sendQuery(chip)}
                        className="rounded-full border border-teal-dark/30 bg-white px-2.5 py-1 text-[11px] font-medium text-teal-dark transition-colors hover:bg-teal-dark hover:text-white"
                      >
                        {chip}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {isTyping && (
              <div className="flex items-start">
                <div className="rounded-2xl rounded-bl-sm border border-slate-200 bg-white px-3.5 py-2 text-xs text-slate-500">
                  DentAI is checking verified data...
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Bar */}
          <form
            onSubmit={handleFormSubmit}
            className="border-t border-slate-200 bg-white p-3"
          >
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about samples, OEM, countries, FSC™..."
                aria-label="Ask DentAI a question"
                className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-xs text-navy placeholder:text-slate-400 focus:border-teal-dark focus:outline-none"
              />
              <button
                type="submit"
                disabled={!input.trim() || isTyping}
                aria-label="Send message to DentAI"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-teal-dark text-white transition-colors hover:bg-navy disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-1.5 text-center text-[10px] text-slate-500">
              Fact-locked to verified dentaids.com data • Concept Demo
            </p>
          </form>
        </div>
      )}

      {/* Always-Visible Floating Launcher */}
      <button
        type="button"
        onClick={handleToggleLauncher}
        aria-label={isOpen ? "Minimize DentAI assistant" : "Open DentAI assistant"}
        aria-expanded={isOpen}
        className="group inline-flex items-center gap-2.5 rounded-full border border-lime-brand/50 bg-navy px-4 py-3 text-sm font-semibold text-white shadow-xl transition-all hover:bg-teal-dark focus:outline-none focus:ring-2 focus:ring-teal-brand focus:ring-offset-2"
      >
        <span className="relative flex h-6 w-6 items-center justify-center rounded-full bg-teal-brand text-white">
          {isOpen ? (
            <X className="h-4 w-4" />
          ) : (
            <Sparkles className="h-3.5 w-3.5" />
          )}
          {!isOpen && (
            <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-lime-brand ring-2 ring-navy" />
          )}
        </span>
        <span>{isOpen ? "Close DentAI" : "DentAI"}</span>
      </button>
    </div>
  );
}
