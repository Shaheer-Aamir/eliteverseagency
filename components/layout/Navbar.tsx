"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { navLinks, site } from "@/data/content";
import PillButton from "@/components/ui/PillButton";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const pill = scrolled;

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center">
        <nav
          className={`pointer-events-auto flex items-center justify-between border backdrop-blur-md transition-all duration-[650ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
            pill
              ? "mt-3 w-[94%] max-w-[1400px] rounded-[40px] border-white/10 bg-ink/90 px-4 py-2 shadow-[0_12px_40px_rgba(0,0,0,0.45)] md:w-[84%] md:px-6 md:py-2.5"
              : "mt-0 w-full max-w-[1600px] rounded-none border-transparent bg-transparent px-5 py-4 md:px-16 md:py-5"
          }`}
        >
          <a
            href="#hero"
            className="flex items-center gap-2.5"
            aria-label={`${site.name}, back to top`}
          >
            <Image
              src="/logo.png"
              alt=""
              width={958}
              height={406}
              priority
              className="h-9 w-auto md:h-11"
            />
          </a>

          <ul className="hidden items-center gap-9 md:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm font-semibold text-paper/80 transition-colors hover:text-accent"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden md:block">
            <PillButton href="#contact">Become a Client</PillButton>
          </div>

          <button
            type="button"
            className="relative z-50 flex size-11 flex-col items-center justify-center gap-1.5 rounded-full border border-white/25 md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            <span
              className={`h-0.5 w-5 bg-paper transition-transform duration-300 ${
                open ? "translate-y-1 rotate-45" : ""
              }`}
            />
            <span
              className={`h-0.5 w-5 bg-paper transition-transform duration-300 ${
                open ? "-translate-y-1 -rotate-45" : ""
              }`}
            />
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col justify-center bg-ink px-6 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <ul className="flex flex-col gap-2">
              {navLinks.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.08 * i, duration: 0.4 }}
                >
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="font-display text-6xl uppercase leading-[1.05] text-paper active:text-accent"
                  >
                    {link.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <div className="mt-10">
              <PillButton href="#contact" onClick={() => setOpen(false)}>Become a Client</PillButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
