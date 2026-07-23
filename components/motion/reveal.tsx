"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  /** Seconds to delay the entrance (used to stagger siblings). */
  delay?: number;
  /** Render as a different element for valid semantics (li, span…). */
  as?: "div" | "li" | "span" | "section";
  className?: string;
  /** Slide distance in px; 0 = fade only. */
  y?: number;
}

/**
 * Scroll-triggered entrance used site-wide: fade + gentle rise, once,
 * disabled entirely for users who prefer reduced motion.
 */
export function Reveal({
  children,
  delay = 0,
  as = "div",
  className,
  y = 20,
}: RevealProps) {
  const reduce = useReducedMotion();
  const Comp = motion[as];

  const variants: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : y },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, delay, ease: [0.21, 0.47, 0.32, 0.98] },
    },
  };

  return (
    <Comp
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
    >
      {children}
    </Comp>
  );
}
