"use client";

import React from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";

/**
 * Slim top scroll-progress bar in forest green (`var(--accent)`),
 * driven strictly by GPU-composited `scaleX` transform.
 */
export function ScrollProgressBar() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{
        scaleX: prefersReducedMotion ? scrollYProgress : smoothProgress,
      }}
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2.5px] origin-left bg-[var(--accent)] will-change-transform"
    />
  );
}
