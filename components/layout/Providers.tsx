"use client";

import { MotionConfig } from "framer-motion";
import SmoothScroll from "./SmoothScroll";
import CustomCursor from "./CustomCursor";
import ChatBot from "./ChatBot";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll />
      <CustomCursor />
      {children}
      <ChatBot />
    </MotionConfig>
  );
}
