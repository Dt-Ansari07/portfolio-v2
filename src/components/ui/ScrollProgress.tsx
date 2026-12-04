"use client";

import { m, useScroll, useSpring } from "motion/react";

/** Thin cyan bar at the top of the viewport showing page scroll progress. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });

  return (
    <m.div
      aria-hidden="true"
      style={{ scaleX }}
      className="bg-accent pointer-events-none fixed inset-x-0 top-0 z-50 h-0.5 origin-left"
    />
  );
}
