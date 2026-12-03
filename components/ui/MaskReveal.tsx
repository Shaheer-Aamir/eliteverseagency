"use client";

import { useRef, type ReactNode } from "react";
import { motion, useInView } from "framer-motion";

// Slides its content up from behind a mask when it scrolls into view.
// The wrapper is observed (not the moving child), otherwise the hidden child never counts as visible.
export default function MaskReveal({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: "105%" }}
        animate={{ y: inView ? 0 : "105%" }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </div>
  );
}
