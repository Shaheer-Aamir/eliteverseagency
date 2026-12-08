"use client";

import { useEffect, type RefObject } from "react";

// Touch screens have no hover, so the hover animations never play there.
// On those devices, add `is-live` while the element sits in the middle band of the screen,
// which triggers the same styles as hovering (see the `gh` and `hv` variants in globals.css).
export function useLiveOnScroll(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!window.matchMedia("(hover: none)").matches) return;

    const io = new IntersectionObserver(
      ([entry]) => el.classList.toggle("is-live", entry.isIntersecting),
      { rootMargin: "-38% 0px -38% 0px", threshold: 0 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      el.classList.remove("is-live");
    };
  }, [ref]);
}
