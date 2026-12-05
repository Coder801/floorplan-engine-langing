"use client";

import { motion, useInView, useReducedMotion, type Variants } from "framer-motion";
import { useRef, type ReactNode } from "react";

// Scroll reveals of the template: a block fades and rises once it nears the viewport. The
// observer root reaches 300px past the fold, so the motion is over by the time it is on screen.
// Reduced motion — a plain fade. Without JavaScript the layout's <noscript> shows every
// [data-reveal] block as is.

export const REVEAL_EASE = [0.21, 0.47, 0.32, 0.98] as const;
const MARGIN = "0px 0px 300px 0px";
const DURATION = 0.6;

export function useRevealed<T extends Element>(ref: React.RefObject<T | null>) {
  return useInView(ref, { once: true, margin: MARGIN });
}

export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const show = useRevealed(ref);
  const hidden = reduced ? { opacity: 0 } : { opacity: 0, y: 28 };

  return (
    <motion.div
      ref={ref}
      data-reveal
      className={className}
      initial={hidden}
      animate={show ? { opacity: 1, y: 0 } : hidden}
      transition={{ duration: DURATION, delay, ease: REVEAL_EASE }}
    >
      {children}
    </motion.div>
  );
}

/** A grid or list whose StaggerItem children come in one after another. */
export function RevealStagger({
  children,
  className,
  stagger = 0.06,
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const show = useRevealed(ref);
  return (
    <motion.div
      ref={ref}
      className={className}
      initial="hidden"
      animate={show ? "visible" : "hidden"}
      transition={{ staggerChildren: stagger }}
    >
      {children}
    </motion.div>
  );
}

const item: Variants = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: DURATION, ease: REVEAL_EASE } },
};

export function StaggerItem({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div data-reveal className={className} variants={item}>
      {children}
    </motion.div>
  );
}
