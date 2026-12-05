"use client";

import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { useRef, type ReactNode } from "react";
import { cn } from "../cn";

// A card with a soft light that follows the pointer (the template's SpotlightCard).
export function SpotlightCard({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const opacity = useMotionValue(0);
  const background = useMotionTemplate`radial-gradient(480px circle at ${x}px ${y}px, color-mix(in srgb, var(--primary) 14%, transparent), transparent 65%)`;

  return (
    <div
      ref={ref}
      onMouseMove={(event) => {
        const rect = ref.current?.getBoundingClientRect();
        if (!rect) return;
        x.set(event.clientX - rect.left);
        y.set(event.clientY - rect.top);
      }}
      onMouseEnter={() => opacity.set(1)}
      onMouseLeave={() => opacity.set(0)}
      className={cn(
        "group relative overflow-hidden rounded-2xl border bg-card shadow-surface transition-[box-shadow,border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-surface-lg",
        className,
      )}
    >
      <motion.div aria-hidden className="pointer-events-none absolute inset-0" style={{ opacity, background }} />
      {children}
    </div>
  );
}
