"use client";

import { useRef, type ReactNode } from "react";
import { useLiveOnScroll } from "@/lib/useLiveOnScroll";

// A list row that plays its hover styles by itself on touch screens when scrolled into view.
export default function LiveGroup({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLLIElement>(null);
  useLiveOnScroll(ref);
  return (
    <li ref={ref} className={`group ${className}`}>
      {children}
    </li>
  );
}
