"use client";

import { useEffect, useRef } from "react";
import type { Project } from "@/data/content";

// 16:9 video preview card. The video plays while hovered, and a click opens the modal.
export default function ProjectCard({
  project,
  onOpen,
}: {
  project: Project;
  onOpen: () => void;
}) {
  const video = useRef<HTMLVideoElement>(null);

  // Play while the card is on screen, pause when it scrolls away.
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.4 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`View project: ${project.name}`}
      className="group block w-full overflow-hidden rounded-[28px] border border-white/10 bg-ink-2 text-left transition-colors duration-300 hover:border-accent/70"
    >
      <div className="relative aspect-video overflow-hidden bg-black">
        <video
          ref={video}
          src={`/projects/${project.slug}.mp4#t=0.001`}
          muted
          loop
          playsInline
          preload="metadata"
          className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      </div>

      <div className="flex items-center justify-between gap-4 p-5 md:p-7">
        <div className="min-w-0">
          <h3 className="font-display text-[clamp(1.4rem,1.9vw,2.1rem)] uppercase leading-[0.95] text-paper">
            {project.name}
          </h3>
          <p className="mt-2 truncate text-sm text-paper/60">
            {project.subtitle}
          </p>
        </div>

        <span className="flex shrink-0 items-center gap-1.5">
          <span className="rounded-full bg-accent px-5 py-3 text-sm font-bold text-black transition-colors group-hover:bg-paper">
            View project
          </span>
          <span className="grid size-11 place-items-center rounded-full border border-white/25 text-paper transition-colors group-hover:border-accent group-hover:text-accent">
            <svg
              viewBox="0 0 24 24"
              className="size-4 transition-transform duration-300 group-hover:-rotate-45"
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
          </span>
        </span>
      </div>
    </button>
  );
}
