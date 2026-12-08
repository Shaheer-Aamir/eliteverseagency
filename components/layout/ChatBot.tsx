"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { contactLinks, getReply, welcome, type ChatLink } from "@/data/chatbot";

const ease = [0.22, 1, 0.36, 1] as const;

type Msg = {
  id: number;
  role: "bot" | "user";
  text: string;
  links?: ChatLink[];
  chips?: string[];
};

function BotAvatar({ className = "size-8" }: { className?: string }) {
  return (
    <span
      className={`grid shrink-0 place-items-center rounded-full bg-ink ring-1 ring-white/15 ${className}`}
    >
      <Image src="/logo.png" alt="" width={958} height={406} className="w-[62%] h-auto" />
    </span>
  );
}

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState("");
  const [unread, setUnread] = useState(true);
  const [nudge, setNudge] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([
    { id: 0, role: "bot", text: welcome.text, chips: welcome.chips },
  ]);
  const idRef = useRef(1);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // A small speech bubble draws the eye after a few seconds, once.
  useEffect(() => {
    const show = setTimeout(() => setNudge(true), 4000);
    const hide = setTimeout(() => setNudge(false), 14000);
    return () => {
      clearTimeout(show);
      clearTimeout(hide);
    };
  }, []);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [msgs, typing, open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    const t = setTimeout(() => {
      if (window.matchMedia("(hover: hover)").matches) inputRef.current?.focus();
    }, 350);
    return () => {
      window.removeEventListener("keydown", onKey);
      clearTimeout(t);
    };
  }, [open]);

  const toggle = () => {
    setOpen((o) => !o);
    setNudge(false);
    setUnread(false);
  };

  const send = useCallback(
    (raw: string) => {
      const text = raw.trim();
      if (!text || typing) return;
      setInput("");
      setMsgs((m) => [...m, { id: idRef.current++, role: "user", text }]);
      setTyping(true);
      const reply = getReply(text);
      timer.current = setTimeout(
        () => {
          setMsgs((m) => [
            ...m,
            { id: idRef.current++, role: "bot", ...reply },
          ]);
          setTyping(false);
        },
        550 + Math.min(reply.text.length * 5, 800),
      );
    },
    [typing],
  );

  const last = msgs[msgs.length - 1];
  const chips = !typing && last.role === "bot" ? last.chips : undefined;

  return (
    <div className="fixed bottom-4 right-3 z-[90] md:bottom-6 md:right-6">
      {/* Chat window */}
      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label="Elite Verse assistant"
            initial={{ opacity: 0, y: 24, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.94 }}
            transition={{ duration: 0.4, ease }}
            style={{ transformOrigin: "bottom right" }}
            className="absolute bottom-[78px] right-0 flex h-[min(620px,calc(100svh-120px))] w-[min(390px,calc(100vw-24px))] flex-col overflow-hidden rounded-[26px] border border-white/12 bg-ink-2/95 shadow-[0_30px_90px_-20px_rgba(0,0,0,0.8),0_0_70px_-25px_rgba(111,155,224,0.5)] backdrop-blur-xl"
          >
            {/* glows */}
            <div className="pointer-events-none absolute -left-16 -top-20 size-56 rounded-full bg-accent/20 blur-[70px]" />
            <div className="pointer-events-none absolute -right-20 top-1/3 size-56 rounded-full bg-sky/15 blur-[80px]" />

            {/* Header */}
            <div className="relative flex items-center gap-3 border-b border-white/10 px-4 py-3.5">
              <div className="relative">
                <BotAvatar className="size-11" />
                <span className="absolute -bottom-0.5 -right-0.5 size-3 rounded-full border-2 border-ink-2 bg-emerald-400" />
              </div>
              <div className="min-w-0 flex-1 leading-tight">
                <p className="font-display text-xl uppercase tracking-wide text-paper">
                  Elite Verse <span className="text-accent">Assistant</span>
                </p>
                <p className="text-xs text-paper/55">Online now, replies instantly</p>
              </div>
              <button
                type="button"
                onClick={toggle}
                aria-label="Close chat"
                className="grid size-9 place-items-center rounded-full text-paper/60 transition-colors hover:bg-white/10 hover:text-paper"
              >
                <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden>
                  <path d="M6 6l12 12M18 6 6 18" />
                </svg>
              </button>
            </div>

            {/* Messages */}
            <div
              ref={scrollRef}
              data-lenis-prevent
              className="relative flex-1 space-y-3 overflow-y-auto overscroll-contain px-4 py-4 [scrollbar-width:thin]"
            >
              {msgs.map((m) => (
                <motion.div
                  key={m.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, ease }}
                  className={`flex gap-2 ${m.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  {m.role === "bot" && <BotAvatar className="mt-0.5 size-7" />}
                  <div className={`max-w-[82%] ${m.role === "user" ? "" : "space-y-2"}`}>
                    <div
                      className={`whitespace-pre-line rounded-2xl px-3.5 py-2.5 text-[14px] leading-relaxed ${
                        m.role === "user"
                          ? "rounded-br-md bg-accent font-semibold text-black"
                          : "rounded-bl-md border border-white/10 bg-white/[0.06] text-paper"
                      }`}
                    >
                      {m.text}
                    </div>
                    {m.links && (
                      <div className="flex flex-wrap gap-1.5">
                        {m.links.map((l) => {
                          const external = l.href.startsWith("http");
                          return (
                            <a
                              key={l.label}
                              href={l.href}
                              target={external ? "_blank" : undefined}
                              rel={external ? "noopener noreferrer" : undefined}
                              onClick={() => l.href.startsWith("#") && setOpen(false)}
                              className="rounded-full border border-sky/40 bg-sky/10 px-3 py-1.5 text-xs font-bold text-sky transition-colors hover:border-accent hover:bg-accent hover:text-black"
                            >
                              {l.label}
                            </a>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}

              {typing && (
                <div className="flex items-center gap-2">
                  <BotAvatar className="size-7" />
                  <div className="flex gap-1 rounded-2xl rounded-bl-md border border-white/10 bg-white/[0.06] px-4 py-3.5">
                    {[0, 1, 2].map((i) => (
                      <span
                        key={i}
                        className="typing-dot size-1.5 rounded-full bg-accent"
                        style={{ animationDelay: `${i * 0.15}s` }}
                      />
                    ))}
                  </div>
                </div>
              )}

              {chips && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, ease, delay: 0.1 }}
                  className="flex flex-wrap gap-2 pl-9"
                >
                  {chips.map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => send(c)}
                      className="rounded-full border border-accent/50 px-3 py-1.5 text-xs font-bold text-accent transition-colors hover:bg-accent hover:text-black"
                    >
                      {c}
                    </button>
                  ))}
                </motion.div>
              )}
            </div>

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              className="relative border-t border-white/10 p-3"
            >
              <div className="flex items-center gap-2 rounded-full border border-white/12 bg-ink/70 py-1.5 pl-4 pr-1.5 transition-colors focus-within:border-accent/70">
                <input
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  maxLength={200}
                  placeholder="Ask about our services..."
                  aria-label="Type your question"
                  className="min-w-0 flex-1 bg-transparent text-base text-paper outline-none focus-visible:!outline-none placeholder:text-paper/40 md:text-sm"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || typing}
                  aria-label="Send message"
                  className="grid size-9 shrink-0 place-items-center rounded-full bg-accent text-black transition-all hover:scale-105 disabled:scale-100 disabled:opacity-40"
                >
                  <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </button>
              </div>
              <p className="mt-2 text-center text-[10px] text-paper/40">
                Automated assistant. For anything else,{" "}
                <a href={contactLinks[0].href} className="underline decoration-accent/60 underline-offset-2 hover:text-accent">
                  email our team
                </a>
                .
              </p>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Nudge bubble */}
      <AnimatePresence>
        {nudge && !open && (
          <motion.button
            type="button"
            onClick={toggle}
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.95 }}
            transition={{ duration: 0.45, ease }}
            style={{ transformOrigin: "bottom right" }}
            className="absolute bottom-[78px] right-0 w-max max-w-[220px] rounded-2xl rounded-br-md border border-white/15 bg-ink-2 px-4 py-3 text-left text-sm font-semibold text-paper shadow-xl"
          >
            <span className="text-accent">Hi there!</span> Got a question? Ask me anything.
          </motion.button>
        )}
      </AnimatePresence>

      {/* Launcher */}
      <button
        type="button"
        onClick={toggle}
        aria-label={open ? "Close chat" : "Open chat assistant"}
        aria-expanded={open}
        className="group relative block size-[62px] rounded-full"
      >
        {!open && (
          <>
            <span className="animate-bot-ping absolute inset-0 rounded-full bg-accent/40" />
            <span className="animate-bot-ping absolute inset-0 rounded-full bg-sky/30 [animation-delay:1.3s]" />
          </>
        )}
        <span
          className={`relative block size-full overflow-hidden rounded-full p-[2.5px] shadow-[0_10px_35px_-5px_rgba(251,176,46,0.55)] transition-transform duration-300 group-hover:scale-110 ${
            open ? "" : "animate-bot-wiggle"
          }`}
        >
          <span
            aria-hidden
            className="animate-ring-spin absolute -inset-[60%] [background:conic-gradient(from_0deg,#fbb02e,#6f9be0,#fbb02e)]"
          />
          <span className="relative grid size-full place-items-center rounded-full bg-ink">
            <AnimatePresence mode="wait" initial={false}>
              {open ? (
                <motion.svg
                  key="x"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  viewBox="0 0 24 24"
                  className="size-6 text-accent"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  aria-hidden
                >
                  <path d="M6 6l12 12M18 6 6 18" />
                </motion.svg>
              ) : (
                <motion.span
                  key="logo"
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.6, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="flex"
                >
                  <Image src="/logo.png" alt="" width={958} height={406} className="w-8 h-auto" />
                </motion.span>
              )}
            </AnimatePresence>
          </span>
        </span>
        {unread && !open && (
          <span className="absolute -right-0.5 -top-0.5 grid size-5 place-items-center rounded-full border-2 border-ink bg-accent text-[10px] font-black text-black">
            1
          </span>
        )}
      </button>
    </div>
  );
}
