"use client";

import { useRef, type ReactNode } from "react";
import { useLiveOnScroll } from "@/lib/useLiveOnScroll";

// Dark card with a accent spotlight that follows the cursor.
// Children can react to hover through Tailwind's `gh:` classes.
export default function ServiceCard({
  title,
  text,
  tags,
  visual,
  className = "",
  titleClassName = "text-[clamp(2.25rem,3.4vw,3.5rem)]",
  layout = "stack",
}: {
  title: string;
  text: string;
  tags: string[];
  visual: ReactNode;
  className?: string;
  titleClassName?: string;
  layout?: "stack" | "split";
}) {
  const ref = useRef<HTMLDivElement>(null);
  useLiveOnScroll(ref);

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      className={`group relative overflow-hidden rounded-[28px] border border-white/10 bg-ink p-7 text-paper transition-colors duration-300 hv:border-accent/60 md:p-9 ${className}`}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 gh:opacity-100"
        style={{
          background:
            "radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), rgba(251,176,46,0.16), transparent 65%)",
        }}
      />

      <div
        className={`relative flex h-full gap-8 ${
          layout === "split"
            ? "flex-col md:flex-row md:items-center md:gap-12"
            : "flex-col"
        }`}
      >
        <div
          className={`flex flex-col ${
            layout === "split" ? "md:w-1/2" : "flex-1"
          }`}
        >
          <h3
            className={`font-display uppercase leading-[0.95] ${titleClassName}`}
          >
            {title}
          </h3>
          <p className="mt-4 max-w-[40ch] text-[15px] leading-relaxed text-paper/65">
            {text}
          </p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {tags.map((t) => (
              <li
                key={t}
                className="rounded-full border border-white/20 px-3.5 py-1 text-xs font-semibold text-paper/80 transition-colors gh:border-accent/60 gh:text-accent"
              >
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div
          className={`relative ${
            layout === "split" ? "md:w-1/2" : "order-first h-44"
          }`}
        >
          {visual}
        </div>
      </div>
    </div>
  );
}
