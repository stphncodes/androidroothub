"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Bot, Send, Sparkles, X } from "lucide-react";

import type { ChatMessage } from "@/types";
import { cn } from "@/lib/utils";

const suggestions = [
  "How do I root itel P65?",
  "Can I root a Samsung Galaxy A15?",
  "Remove bloatware without root",
  "Is the Pixel 8 easy to root?",
];

let idSeed = 0;
const nextId = () => `m${++idSeed}`;

export function RootAssistant() {
  const [open, setOpen] = React.useState(false);
  const [input, setInput] = React.useState("");
  const [busy, setBusy] = React.useState(false);
  const [messages, setMessages] = React.useState<
    (ChatMessage & { link?: string | null })[]
  >([
    {
      id: nextId(),
      role: "assistant",
      content:
        "Hi! I'm the Root Assistant. Ask me about rooting, unrooting or removing bloatware on any phone — e.g. “How do I root itel P65?”",
    },
  ]);
  const scrollRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, open]);

  async function send(text: string) {
    const content = text.trim();
    if (!content || busy) return;
    setInput("");
    setBusy(true);
    setMessages((m) => [
      ...m,
      { id: nextId(), role: "user", content },
      { id: nextId(), role: "assistant", content: "", pending: true },
    ]);

    try {
      const res = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: content }),
      });
      const data = await res.json();
      setMessages((m) => {
        const copy = [...m];
        const last = copy[copy.length - 1];
        copy[copy.length - 1] = {
          ...last,
          content: data.answer ?? "Something went wrong. Please try again.",
          link: data.link ?? null,
          pending: false,
        };
        return copy;
      });
    } catch {
      setMessages((m) => {
        const copy = [...m];
        copy[copy.length - 1] = {
          ...copy[copy.length - 1],
          content: "I couldn't reach the research service. Please try again.",
          pending: false,
        };
        return copy;
      });
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      {/* Launcher */}
      <motion.button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label="Open Root Assistant"
        className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-[linear-gradient(100deg,var(--brand-from),var(--brand-to))] px-4 py-3 font-medium text-[oklch(0.16_0.04_157)] shadow-[0_12px_40px_-8px_var(--primary)] sm:bottom-6 sm:right-6"
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
      >
        {open ? <X className="size-5" /> : <Sparkles className="size-5" />}
        <span className="hidden text-sm sm:inline">
          {open ? "Close" : "Root Assistant"}
        </span>
      </motion.button>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="glass-strong fixed bottom-24 right-4 z-50 flex h-[min(34rem,75vh)] w-[min(24rem,92vw)] flex-col overflow-hidden rounded-3xl shadow-2xl shadow-black/40 sm:right-6"
          >
            {/* Header */}
            <div className="flex items-center gap-3 border-b border-border/60 px-4 py-3.5">
              <span className="flex size-9 items-center justify-center rounded-xl bg-primary/15 text-primary">
                <Bot className="size-5" />
              </span>
              <div className="flex-1">
                <p className="text-sm font-semibold leading-tight">
                  Root Assistant
                </p>
                <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <span className="size-1.5 rounded-full bg-primary" />
                  Grounded in verified device data
                </p>
              </div>
            </div>

            {/* Messages */}
            <div
              ref={scrollRef}
              className="flex-1 space-y-3 overflow-y-auto px-4 py-4"
            >
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={cn(
                    "flex",
                    m.role === "user" ? "justify-end" : "justify-start",
                  )}
                >
                  <div
                    className={cn(
                      "max-w-[85%] whitespace-pre-line rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed",
                      m.role === "user"
                        ? "bg-primary text-primary-foreground"
                        : "glass text-foreground",
                    )}
                  >
                    {m.pending ? (
                      <span className="flex gap-1 py-1">
                        <Dot /> <Dot delay={0.15} /> <Dot delay={0.3} />
                      </span>
                    ) : (
                      <>
                        {m.content}
                        {m.link ? (
                          <Link
                            href={m.link}
                            onClick={() => setOpen(false)}
                            className="mt-2 flex items-center gap-1 text-xs font-medium text-primary hover:underline"
                          >
                            Open full guide
                            <ArrowUpRight className="size-3.5" />
                          </Link>
                        ) : null}
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Suggestions */}
            {messages.length <= 1 ? (
              <div className="flex flex-wrap gap-2 px-4 pb-2">
                {suggestions.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => send(s)}
                    className="rounded-full glass px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {s}
                  </button>
                ))}
              </div>
            ) : null}

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              className="flex items-center gap-2 border-t border-border/60 p-3"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about your phone…"
                className="h-10 flex-1 rounded-xl bg-secondary/50 px-3.5 text-sm outline-none placeholder:text-muted-foreground focus:ring-2 focus:ring-primary/30"
              />
              <button
                type="submit"
                disabled={busy || !input.trim()}
                aria-label="Send"
                className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground transition-all hover:brightness-110 disabled:opacity-40"
              >
                <Send className="size-4" />
              </button>
            </form>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}

function Dot({ delay = 0 }: { delay?: number }) {
  return (
    <motion.span
      className="size-1.5 rounded-full bg-muted-foreground"
      animate={{ opacity: [0.3, 1, 0.3] }}
      transition={{ duration: 1, repeat: Infinity, delay }}
    />
  );
}
