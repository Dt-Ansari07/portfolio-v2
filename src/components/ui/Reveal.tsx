"use client";

import type { ReactNode } from "react";
import { m } from "motion/react";
import { duration, easeOutExpo } from "@/lib/motion";

type RevealProps = {
  children: ReactNode;
  delayMs?: number;
  className?: string;
};

/**
 * Fades and slides content up the first time it enters the viewport.
 * `data-reveal` lets the <noscript> rule in layout.tsx keep content visible
 * when JavaScript is unavailable.
 */
export function Reveal({ children, delayMs = 0, className }: RevealProps) {
  return (
    <m.div
      data-reveal
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: duration.base, ease: easeOutExpo, delay: delayMs / 1000 }}
    >
      {children}
    </m.div>
  );
}
