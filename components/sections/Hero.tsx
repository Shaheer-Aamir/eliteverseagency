"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { site, socials } from "@/data/content";
import RotatingBadge from "@/components/ui/RotatingBadge";

const ease = [0.22, 1, 0.36, 1] as const;

// Each name line slides up from behind a mask: the one orchestrated moment of the page load.
function NameLine({ text, delay }: { text: string; delay: number }) {
  return (
    <span className="block overflow-hidden py-[0.03em]">
      <motion.span
        className="block"
        initial={{ y: "110%" }}
        animate={{ y: 0 }}
        transition={{ duration: 1, ease, delay }}
      >
        {text}
      </motion.span>
    </span>
  );
}

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative isolate flex min-h-svh flex-col overflow-hidden bg-ink"
    >
      {/* Background: grid texture and a soft lime glow behind the portrait */}
      <div className="bg-grid pointer-events-none absolute inset-0 -z-10" />
      <div className="pointer-events-none absolute right-[4%] top-[8%] -z-10 size-[70vmin] rounded-full bg-lime/15 blur-[120px]" />

      {/* Portrait */}
      <motion.div
        className="relative z-10 mt-14 aspect-[843/850] w-full md:absolute md:bottom-0 md:right-0 md:top-auto md:mt-0 md:h-[92svh] md:w-auto"
        initial={{ opacity: 0, y: 40, scale: 1.04 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1.2, ease, delay: 0.1 }}
      >
        <Image
          src="/images/shaheer.png"
          alt={`Portrait of ${site.name}`}
          fill
          priority
          sizes="(min-width: 768px) 92svh, 100vw"
          className="object-contain object-bottom"
          style={{
            filter:
              "contrast(1.06) saturate(0.95) drop-shadow(0 0 36px rgba(198,255,26,0.16))",
            maskImage: "linear-gradient(to bottom, #000 80%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, #000 80%, transparent 100%)",
          }}
        />
      </motion.div>

      {/* Social rail (desktop) */}
      <motion.ul
        className="absolute left-5 top-1/2 z-20 hidden -translate-y-1/2 flex-col gap-5 md:flex lg:left-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.3 }}
      >
        {socials.map((s) => (
          <li key={s.label}>
            <a
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
              className="text-xs font-bold text-paper/60 transition-colors hover:text-lime"
            >
              {s.short}
            </a>
          </li>
        ))}
      </motion.ul>

      {/* Rotating badge (desktop) */}
      <motion.div
        className="absolute bottom-10 right-16 z-20 hidden md:block"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease, delay: 1.2 }}
      >
        <RotatingBadge className="size-32 lg:size-36" />
      </motion.div>

      {/* Text: name first on mobile, description above the name on desktop */}
      <div className="relative z-20 mx-auto -mt-[14vw] flex w-full max-w-[1600px] flex-1 flex-col justify-start gap-6 px-5 pb-10 pt-0 md:mt-0 md:flex-col-reverse md:gap-8 md:px-16 md:pb-12 md:pt-32">
        <h1
          className="font-display uppercase leading-[0.86] tracking-[0.005em] text-lime text-[clamp(4.5rem,min(24vw,27svh),16rem)] md:text-[clamp(5rem,min(17vw,26svh),17rem)]"
        >
          <span className="sr-only">{site.name}</span>
          <span aria-hidden className="block">
            <NameLine text={site.firstName} delay={0.35} />
            <NameLine text={site.lastName} delay={0.5} />
          </span>
        </h1>
        <div className="flex max-w-md flex-col items-start gap-4">
          <motion.div
            className="flex items-center gap-2.5 rounded-full border border-white/15 bg-ink/70 py-2 pl-3 pr-4 backdrop-blur"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease, delay: 1.0 }}
          >
            <span className="relative flex size-2.5">
              <span className="absolute inline-flex size-full animate-ping-soft rounded-full bg-lime" />
              <span className="relative inline-flex size-2.5 rounded-full bg-lime" />
            </span>
            <span className="text-xs font-semibold text-paper">
              {site.availability}
            </span>
          </motion.div>

          <motion.p
            className="text-[15px] leading-relaxed text-paper/80 md:text-base"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 1.1 }}
          >
            <span className="font-bold text-paper">{site.role}.</span>{" "}
            {site.description}
          </motion.p>
        </div>
      </div>
    </section>
  );
}
