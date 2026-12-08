"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { contact, site, socials } from "@/data/content";
import MaskReveal from "@/components/ui/MaskReveal";

const steps = contact.steps;
const total = steps.length;
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const letters = ["A", "B", "C", "D", "E", "F"];

type Answers = Record<string, string>;
type Status = "idle" | "sending" | "sent" | "error";

const slide = {
  initial: (d: number) => ({ opacity: 0, y: 36 * d }),
  animate: { opacity: 1, y: 0 },
  exit: (d: number) => ({ opacity: 0, y: -36 * d }),
};

function validate(id: string, value: string): string {
  const v = value.trim();
  if (id === "name" && v.length < 1) return "Please tell me your name.";
  if (id === "intent" && !v) return "Pick one to continue.";
  if (id === "message" && v.length < 5) return "Add a few words so we know how to help.";
  if (id === "timeline" && !v) return "Pick one to continue.";
  if (id === "email" && !emailRe.test(v)) return "That email doesn't look right.";
  return "";
}

function Arrow() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

export default function Contact() {
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [answers, setAnswers] = useState<Answers>({
    name: "",
    intent: "",
    message: "",
    timeline: "",
    email: "",
    company: "",
  });
  const [error, setError] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState("");
  const [copied, setCopied] = useState(false);
  const started = useRef(false);
  const panel = useRef<HTMLDivElement>(null);

  const current = steps[step];
  const firstName = answers.name.trim().split(/\s+/)[0];
  const question = current.question.replace("{name}", firstName || "there");

  // After the visitor starts, move focus to the new question (without scrolling the page).
  useEffect(() => {
    if (!started.current || status !== "idle") return;
    const t = setTimeout(() => {
      panel.current
        ?.querySelector<HTMLElement>("[data-focus]")
        ?.focus({ preventScroll: true });
    }, 380);
    return () => clearTimeout(t);
  }, [step, status]);

  async function submit(data: Answers) {
    setStatus("sending");
    setServerError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || "Something went wrong.");
      setStatus("sent");
    } catch (e) {
      setServerError(e instanceof Error ? e.message : "Something went wrong.");
      setStatus("error");
    }
  }

  function next(override?: string) {
    const value = override ?? answers[current.id];
    const err = validate(current.id, value);
    if (err) {
      setError(err);
      return;
    }
    setError("");
    started.current = true;
    const updated = { ...answers, [current.id]: value };
    setAnswers(updated);
    if (step < total - 1) {
      setDir(1);
      setStep(step + 1);
    } else {
      submit(updated);
    }
  }

  function back() {
    if (step === 0) return;
    setError("");
    setDir(-1);
    setStep(step - 1);
  }

  function reset() {
    setAnswers({ name: "", intent: "", message: "", timeline: "", email: "", company: "" });
    setStep(0);
    setDir(1);
    setError("");
    setStatus("idle");
    started.current = false;
  }

  function onKeyDown(e: React.KeyboardEvent) {
    if (status !== "idle" || current.kind !== "choice") return;
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const i = letters.indexOf(e.key.toUpperCase());
    if (i >= 0 && i < current.options.length) {
      e.preventDefault();
      setAnswers((a) => ({ ...a, [current.id]: current.options[i] }));
      setTimeout(() => next(current.options[i]), 220);
    }
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable, the mailto link still works */
    }
  }

  const progress = status === "sent" ? 100 : (step / total) * 100;

  return (
    <section id="contact" className="bg-ink text-paper">
      <div className="mx-auto max-w-[1600px] px-5 pb-24 pt-24 md:px-16 md:pb-32 md:pt-36">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <MaskReveal className="md:col-span-8">
            <h2 className="font-display text-[clamp(3.5rem,9.5vw,9.5rem)] uppercase leading-[0.9] text-accent">
              {contact.heading}
            </h2>
          </MaskReveal>
          <p className="max-w-[36ch] text-lg leading-relaxed text-paper/70 md:col-span-4 md:justify-self-end">
            {contact.intro}
          </p>
        </div>

        <div className="mt-16 grid gap-10 md:mt-24 md:grid-cols-12 md:gap-8">
          {/* Direct contact details */}
          <div className="flex flex-col gap-8 md:col-span-4">
            <div className="flex w-fit items-center gap-2.5 rounded-full border border-white/15 py-2 pl-3 pr-4">
              <span className="relative flex size-2.5">
                <span className="absolute inline-flex size-full animate-ping-soft rounded-full bg-accent" />
                <span className="relative inline-flex size-2.5 rounded-full bg-accent" />
              </span>
              <span className="text-xs font-semibold">{site.availability}</span>
            </div>

            <div>
              <p className="text-sm text-paper/60">Prefer a direct line?</p>
              <a
                href={`mailto:${site.email}`}
                className="mt-2 block break-all font-display text-[clamp(1.6rem,2.4vw,2.4rem)] leading-tight transition-colors hover:text-accent"
              >
                {site.email}
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className="mt-3 rounded-full border border-white/25 px-4 py-1.5 text-xs font-semibold transition-colors hover:border-accent hover:text-accent"
              >
                {copied ? "Copied" : "Copy email"}
              </button>
            </div>

            <ul className="flex flex-wrap gap-2">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-white/20 px-4 py-2 text-sm font-semibold text-paper/80 transition-colors hover:border-accent hover:text-accent"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>

            <p className="max-w-[32ch] text-sm leading-relaxed text-paper/50">
              Every message is read by our team. No bots, no sales scripts.
            </p>
          </div>

          {/* Typeform-style form */}
          <div
            ref={panel}
            onKeyDown={onKeyDown}
            className="relative overflow-hidden rounded-[28px] border border-white/10 bg-ink-2 md:col-span-8"
          >
            <div className="h-1 w-full bg-white/10">
              <motion.div
                className="h-full bg-accent"
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>

            <div className="flex min-h-[480px] flex-col p-6 md:min-h-[520px] md:p-12">
              {status === "sent" ? (
                <motion.div
                  className="my-auto flex flex-col items-start gap-6"
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                >
                  <span className="grid size-16 place-items-center rounded-full bg-accent text-black">
                    <svg viewBox="0 0 24 24" className="size-8" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                      <motion.path
                        d="M5 12.5l4.5 4.5L19 7.5"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                      />
                    </svg>
                  </span>
                  <h3 className="font-display text-[clamp(2.25rem,4.5vw,4rem)] uppercase leading-[0.95]">
                    Message sent, {firstName}
                  </h3>
                  <p className="max-w-[44ch] text-lg leading-relaxed text-paper/70">
                    Thanks for reaching out. We&apos;ll read it and reply to{" "}
                    <span className="font-semibold text-paper">{answers.email}</span> soon.
                  </p>
                  <button
                    type="button"
                    onClick={reset}
                    className="rounded-full border border-white/25 px-5 py-2.5 text-sm font-bold transition-colors hover:border-accent hover:text-accent"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <>
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-semibold text-paper/60">
                      {step + 1} / {total}
                    </span>
                    <button
                      type="button"
                      onClick={back}
                      disabled={step === 0 || status === "sending"}
                      className="rounded-full border border-white/20 px-4 py-1.5 text-xs font-semibold transition-colors enabled:hover:border-accent enabled:hover:text-accent disabled:opacity-30"
                    >
                      Back
                    </button>
                  </div>

                  <form
                    className="mt-8 flex flex-1 flex-col"
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (status !== "sending") next();
                    }}
                    noValidate
                  >
                    <input
                      type="text"
                      name="company"
                      tabIndex={-1}
                      autoComplete="off"
                      aria-hidden
                      value={answers.company}
                      onChange={(e) => setAnswers((a) => ({ ...a, company: e.target.value }))}
                      className="absolute -left-[9999px] h-0 w-0 opacity-0"
                    />

                    <div className="flex-1">
                      <AnimatePresence mode="wait" custom={dir}>
                        <motion.div
                          key={step}
                          custom={dir}
                          variants={slide}
                          initial="initial"
                          animate="animate"
                          exit="exit"
                          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        >
                          <h3 className="font-display text-[clamp(1.9rem,3.4vw,3.25rem)] uppercase leading-[1]">
                            {question}
                          </h3>

                          <div className="mt-8 md:mt-10">
                            {current.kind === "choice" ? (
                              <div className="grid gap-3 sm:grid-cols-2">
                                {current.options.map((opt, i) => {
                                  const selected = answers[current.id] === opt;
                                  return (
                                    <button
                                      key={opt}
                                      type="button"
                                      data-focus={i === 0 ? "" : undefined}
                                      onClick={() => {
                                        setAnswers((a) => ({ ...a, [current.id]: opt }));
                                        setTimeout(() => next(opt), 220);
                                      }}
                                      className={`flex items-center gap-3 rounded-2xl border px-4 py-4 text-left text-base font-semibold transition-colors ${
                                        selected
                                          ? "border-accent bg-accent text-black"
                                          : "border-white/20 hover:border-accent hover:text-accent"
                                      }`}
                                    >
                                      <span
                                        className={`grid size-7 shrink-0 place-items-center rounded-md border text-xs font-bold ${
                                          selected ? "border-black/40" : "border-white/30"
                                        }`}
                                      >
                                        {letters[i]}
                                      </span>
                                      {opt}
                                    </button>
                                  );
                                })}
                              </div>
                            ) : current.kind === "long" ? (
                              <textarea
                                data-focus=""
                                rows={4}
                                value={answers[current.id]}
                                placeholder={current.placeholder}
                                onChange={(e) =>
                                  setAnswers((a) => ({ ...a, [current.id]: e.target.value }))
                                }
                                onKeyDown={(e) => {
                                  if (e.key === "Enter" && !e.shiftKey) {
                                    e.preventDefault();
                                    next();
                                  }
                                }}
                                aria-label={question}
                                className="w-full resize-none border-b-2 border-white/25 bg-transparent pb-3 text-xl leading-relaxed text-paper outline-none transition-colors placeholder:text-paper/30 focus:border-accent md:text-2xl"
                              />
                            ) : (
                              <input
                                data-focus=""
                                type={current.kind === "email" ? "email" : "text"}
                                inputMode={current.kind === "email" ? "email" : "text"}
                                autoComplete={current.kind === "email" ? "email" : "name"}
                                value={answers[current.id]}
                                placeholder={current.placeholder}
                                onChange={(e) =>
                                  setAnswers((a) => ({ ...a, [current.id]: e.target.value }))
                                }
                                aria-label={question}
                                className="w-full border-b-2 border-white/25 bg-transparent pb-3 text-xl text-paper outline-none transition-colors placeholder:text-paper/30 focus:border-accent md:text-3xl"
                              />
                            )}
                          </div>
                        </motion.div>
                      </AnimatePresence>
                    </div>

                    <div className="mt-8 flex flex-wrap items-center gap-4">
                      {current.kind !== "choice" && (
                        <button
                          type="submit"
                          disabled={status === "sending"}
                          className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-bold text-black transition-colors hover:bg-paper disabled:opacity-60"
                        >
                          {step === total - 1
                            ? status === "sending"
                              ? "Sending..."
                              : "Send message"
                            : "OK"}
                          <Arrow />
                        </button>
                      )}
                      {current.kind === "text" || current.kind === "email" ? (
                        <span className="hidden text-xs text-paper/40 md:inline">
                          press Enter
                        </span>
                      ) : current.kind === "long" ? (
                        <span className="hidden text-xs text-paper/40 md:inline">
                          Enter to continue, Shift + Enter for a new line
                        </span>
                      ) : (
                        <span className="hidden text-xs text-paper/40 md:inline">
                          press a letter key to choose
                        </span>
                      )}
                      {error && (
                        <span role="alert" className="text-sm font-semibold text-accent">
                          {error}
                        </span>
                      )}
                    </div>

                    {status === "error" && (
                      <p role="alert" className="mt-4 text-sm leading-relaxed text-paper/80">
                        {serverError} You can also email me directly at{" "}
                        <a className="font-semibold text-accent underline" href={`mailto:${site.email}`}>
                          {site.email}
                        </a>
                        .
                      </p>
                    )}
                  </form>
                </>
              )}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
