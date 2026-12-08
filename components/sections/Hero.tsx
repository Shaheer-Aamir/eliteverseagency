"use client";

import { motion } from "framer-motion";
import { site } from "@/data/content";
import PillButton from "@/components/ui/PillButton";
import HeroDashboard from "@/components/ui/HeroDashboard";

const ease = [0.22, 1, 0.36, 1] as const;

// Each headline line slides up from behind a mask: the one orchestrated moment of the page load.
function Line({
  children,
  delay,
  className = "",
}: {
  children: React.ReactNode;
  delay: number;
  className?: string;
}) {
  return (
    <span className="block overflow-hidden py-[0.03em]">
      <motion.span
        className={`block ${className}`}
        initial={{ y: "110%" }}
        animate={{ y: 0 }}
        transition={{ duration: 1, ease, delay }}
      >
        {children}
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
      {/* Background: grid texture, an orange glow and a blue glow */}
      <div className="bg-grid pointer-events-none absolute inset-0 -z-10" />
      <div className="pointer-events-none absolute -left-[8%] top-[6%] -z-10 size-[55vmin] rounded-full bg-accent/10 blur-[130px]" />
      <div className="pointer-events-none absolute -right-[6%] top-[18%] -z-10 size-[65vmin] rounded-full bg-sky/20 blur-[140px]" />

      <div className="relative z-20 mx-auto grid w-full max-w-[1600px] flex-1 items-center gap-14 px-5 pb-16 pt-28 md:grid-cols-12 md:gap-8 md:px-16 md:pb-20 md:pt-32">
        <div className="md:col-span-6 lg:col-span-6">
          <motion.div
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-ink/70 py-2 pl-3 pr-4 backdrop-blur"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease, delay: 0.2 }}
          >
            <span className="relative flex size-2.5">
              <span className="absolute inline-flex size-full animate-ping-soft rounded-full bg-accent" />
              <span className="relative inline-flex size-2.5 rounded-full bg-accent" />
            </span>
            <span className="text-xs font-semibold text-paper">
              {site.availability}
            </span>
          </motion.div>

          <h1 className="font-display uppercase leading-[0.9] tracking-[0.005em] text-paper text-[clamp(3.6rem,min(15vw,12.5svh),9rem)] md:text-[clamp(3.4rem,min(7.4vw,13svh),9rem)]">
            <span className="sr-only">It&apos;s Our Business To Grow Yours</span>
            <span aria-hidden className="block">
              <Line delay={0.3}>It&apos;s Our</Line>
              <Line delay={0.42}>Business To</Line>
              <Line delay={0.54} className="text-accent">
                Grow Yours
              </Line>
            </span>
          </h1>

          <motion.p
            className="mt-6 max-w-[34ch] text-[15px] leading-relaxed text-paper/75 md:text-base"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 1.0 }}
          >
            Software, websites and AI that turn visitors into customers.
          </motion.p>

          <motion.div
            className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 1.15 }}
          >
            <PillButton href="#contact">Become a Client</PillButton>
            <a
              href="#services"
              className="text-sm font-bold text-paper/80 underline decoration-sky/60 decoration-2 underline-offset-8 transition-colors hover:text-sky"
            >
              See what we do
            </a>
          </motion.div>
        </div>

        <div className="relative md:col-span-6">
          <HeroDashboard />
        </div>
      </div>
    </section>
  );
}
