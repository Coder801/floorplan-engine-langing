"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { FolderCheckIcon, MessageCircleQuestionIcon, ScanSearchIcon, UploadIcon } from "lucide-react";
import { useRef } from "react";
import type { Card } from "@/content";

// Icon and gradient per step, in dictionary order: upload, AI + engineer, questions, the set.
const LOOK = [
  { icon: UploadIcon, gradient: "from-primary to-secondary" },
  { icon: ScanSearchIcon, gradient: "from-secondary to-accent" },
  { icon: MessageCircleQuestionIcon, gradient: "from-accent to-primary" },
  { icon: FolderCheckIcon, gradient: "from-pink to-secondary" },
] as const;

export function StepCard({ step, index }: { step: Card; index: number }) {
  const ref = useRef<HTMLLIElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.9]);
  const opacity = useTransform(scrollYProgress, [0, 0.7, 1], [1, 1, 0.55]);
  const { icon: Icon, gradient } = LOOK[index % LOOK.length]!;

  return (
    <li ref={ref} className="sticky" style={{ top: `calc(6rem + ${index * 1.6}rem)` }}>
      <motion.div style={{ scale, opacity }} className="origin-top">
        <div className="group relative flex min-h-72 flex-col justify-between overflow-hidden rounded-3xl border bg-card p-8 shadow-2xl lg:min-h-80 lg:flex-row lg:items-center lg:gap-12 lg:p-14">
          <div
            aria-hidden
            className={`pointer-events-none absolute -top-16 -right-16 size-64 rounded-full bg-linear-to-br ${gradient} opacity-15 blur-3xl`}
          />
          <div className="relative max-w-2xl">
            <div className="flex items-center gap-4">
              <span
                className={`flex size-14 items-center justify-center rounded-2xl bg-linear-to-br ${gradient} shadow-lg lg:size-16`}
              >
                <Icon aria-hidden className="size-6 text-white lg:size-7" />
              </span>
              <span aria-hidden className="font-heading text-5xl font-semibold text-muted-foreground/70 lg:text-7xl">
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>
            <h3 className="mt-6 font-heading text-2xl font-semibold lg:text-4xl">{step.title}</h3>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground lg:mt-4 lg:text-xl">{step.text}</p>
          </div>
          <div aria-hidden className="relative hidden shrink-0 lg:block">
            <div
              className={`grid size-48 place-items-center overflow-hidden rounded-3xl bg-linear-to-br ${gradient} opacity-90 shadow-xl xl:size-56`}
            >
              {/* Fly-through on hover: one icon leaves top-right, another comes in bottom-left */}
              <Icon className="col-start-1 row-start-1 size-20 text-white/90 transition-all duration-500 ease-out group-hover:translate-x-[150%] group-hover:translate-y-[-150%] group-hover:opacity-0" />
              <Icon className="col-start-1 row-start-1 size-20 translate-x-[-150%] translate-y-[150%] text-white/90 opacity-0 transition-all duration-500 ease-out group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100" />
            </div>
          </div>
        </div>
      </motion.div>
    </li>
  );
}
