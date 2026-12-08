"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import type { Project } from "@/data/content";

export default function ProjectModal({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  const closeBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    closeBtn.current?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-3 backdrop-blur-sm md:p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={project.name}
    >
      <motion.div
        data-lenis-prevent
        className="relative max-h-[92svh] w-full max-w-5xl overflow-y-auto rounded-[28px] border border-white/10 bg-ink-2"
        initial={{ opacity: 0, y: 40, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 30, scale: 0.98 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={closeBtn}
          type="button"
          onClick={onClose}
          aria-label="Close project"
          className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-full bg-accent text-black transition-colors hover:bg-paper"
        >
          <svg
            viewBox="0 0 24 24"
            className="size-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            aria-hidden
          >
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>

        <video
          key={project.slug}
          src={`/projects/${project.slug}.mp4`}
          className="aspect-video w-full bg-black object-cover"
          controls
          autoPlay
          muted
          loop
          playsInline
        />

        <div className="grid gap-8 p-6 md:grid-cols-12 md:gap-10 md:p-10">
          <div className="md:col-span-5">
            <h3 className="font-display text-[clamp(1.9rem,3.2vw,3rem)] uppercase leading-[0.95] text-accent">
              {project.name}
            </h3>
            <p className="mt-3 text-base font-semibold text-paper/80">
              {project.subtitle}
            </p>
          </div>
          <div className="md:col-span-7">
            <p className="text-lg leading-relaxed text-paper/80">
              {project.description}
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full border border-white/20 px-4 py-1.5 text-sm font-semibold text-paper/85"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
