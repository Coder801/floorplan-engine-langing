"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { useRef } from "react";
import { REVEAL_EASE, useRevealed } from "../Reveal";

const word: Variants = {
  hidden: { y: "115%" },
  visible: { y: 0, transition: { duration: 0.55, ease: REVEAL_EASE } },
};

// A heading that rises word by word from under a mask (the template's TextReveal). Screen readers
// get the whole string from aria-label; reduced motion — a plain fade.
export function TextReveal({ children, delay = 0 }: { children: string; delay?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();
  const show = useRevealed(ref);

  if (reduced) {
    return (
      <motion.span
        ref={ref}
        data-reveal
        className="block"
        initial={{ opacity: 0 }}
        animate={{ opacity: show ? 1 : 0 }}
        transition={{ duration: 0.5, delay }}
      >
        {children}
      </motion.span>
    );
  }

  const words = children.split(" ");
  return (
    <motion.span
      ref={ref}
      className="block"
      initial="hidden"
      animate={show ? "visible" : "hidden"}
      transition={{ staggerChildren: 0.045, delayChildren: delay }}
      aria-label={children}
    >
      {words.map((text, i) => (
        <span key={`${text}-${i}`} aria-hidden className="inline-flex overflow-hidden pb-[0.12em] align-bottom">
          <motion.span data-reveal className="inline-block" variants={word}>
            {text}
            {i < words.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}
