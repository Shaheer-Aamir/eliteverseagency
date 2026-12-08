"use client";

import { useRef } from "react";
import { motion, useInView, useScroll, useSpring } from "framer-motion";
import { process } from "@/data/content";
import MaskReveal from "@/components/ui/MaskReveal";

type Step = (typeof process.steps)[number];

function StepRow({ step, index }: { step: Step; index: number }) {
  const ref = useRef<HTMLLIElement>(null);
  const reached = useInView(ref, { once: true, margin: "0px 0px -50% 0px" });
  const left = index % 2 === 0;

  const card = (
    <div
      className={`rounded-[24px] border bg-ink p-6 text-paper transition-colors duration-500 md:p-8 ${
        reached ? "border-accent/60" : "border-white/10"
      }`}
    >
      <h3 className="font-display text-[clamp(1.9rem,3vw,3rem)] uppercase leading-none">
        {step.title}
      </h3>
      <p className="mt-3 max-w-[42ch] text-[15px] leading-relaxed text-paper/70">
        {step.text}
      </p>
      <span className="mt-5 inline-block rounded-full bg-accent px-4 py-1.5 text-xs font-bold text-black">
        {step.output}
      </span>
    </div>
  );

  return (
    <li
      ref={ref}
      className="grid grid-cols-[auto_1fr] items-center gap-5 md:grid-cols-[1fr_auto_1fr] md:gap-10"
    >
      {/* Desktop only: card on the left for odd steps */}
      <div className="hidden md:block">{left ? card : null}</div>

      <div
        className={`relative z-10 grid size-10 place-items-center rounded-full border-2 border-white/20 font-display text-lg transition-colors duration-500 md:size-14 md:text-2xl ${
          reached ? "bg-accent text-black" : "bg-surface text-paper/50"
        }`}
      >
        {index + 1}
      </div>

      {/* Mobile: always here. Desktop: only for steps on the right. */}
      <div className={left ? "md:hidden" : ""}>{card}</div>
    </li>
  );
}

export default function Process() {
  const list = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({
    target: list,
    offset: ["start 60%", "end 60%"],
  });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });

  return (
    <section id="process" className="bg-surface text-paper">
      <div className="mx-auto max-w-[1600px] px-5 py-24 md:px-16 md:py-36">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <MaskReveal className="md:col-span-8">
            <h2 className="font-display text-[clamp(3.5rem,9.5vw,9.5rem)] uppercase leading-[0.9]">
              {process.heading}
            </h2>
          </MaskReveal>
          <p className="max-w-[36ch] text-lg leading-relaxed text-paper/65 md:col-span-4 md:justify-self-end">
            {process.intro}
          </p>
        </div>

        <div className="relative mt-16 md:mt-24">
          {/* Roadmap line: faint track with an orange line that fills as you scroll */}
          <div
            aria-hidden
            className="absolute bottom-5 left-5 top-5 w-0.5 -translate-x-1/2 bg-white/10 md:left-1/2"
          >
            <motion.div
              className="h-full origin-top bg-accent"
              style={{ scaleY: fill }}
            />
          </div>

          <ol ref={list} className="relative flex flex-col gap-8 md:gap-14">
            {process.steps.map((step, i) => (
              <StepRow key={step.title} step={step} index={i} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
