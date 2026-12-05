"use client";

import { motion } from "framer-motion";
import type { Content } from "@/content";
import { ICONS } from "@/ui/icons";

const EASE = [0.21, 0.47, 0.32, 0.98] as const;

// The window beside the hero copy (Orion's stats panel without the figures): a glass app window
// with what the set contains as tiles that come in one after another, and a status line.
export function HeroPanel({
  panel,
  reduced,
}: {
  panel: Content["hero"]["panel"];
  reduced: boolean;
}) {
  return (
    <motion.div
      aria-label={panel.label}
      role="group"
      data-reveal
      initial={reduced ? { opacity: 0 } : { opacity: 0, y: 48, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.9, delay: 0.4, ease: EASE }}
      className="relative w-full"
    >
      <div
        aria-hidden
        className="absolute -inset-x-8 top-8 h-full rounded-4xl bg-linear-to-r from-primary/25 via-secondary/20 to-accent/15 blur-3xl"
      />
      <div className="relative overflow-hidden rounded-2xl shadow-2xl glass-strong">
        <div className="flex items-center gap-2 border-b px-5 py-3.5">
          <span aria-hidden className="size-3 rounded-full bg-pink/70" />
          <span aria-hidden className="size-3 rounded-full bg-secondary/70" />
          <span aria-hidden className="size-3 rounded-full bg-accent/70" />
          <p className="mx-auto flex h-7 w-full max-w-72 items-center justify-center truncate rounded-lg bg-muted/60 px-3 text-sm font-medium text-muted-foreground">
            {panel.label}
          </p>
        </div>

        <ul className="grid grid-cols-2 gap-3 p-5">
          {panel.items.map((tile, i) => {
            const Icon = ICONS[tile.icon];
            return (
              <motion.li
                key={tile.title}
                data-reveal
                initial={reduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.1 + i * 0.15, ease: EASE }}
                className="group rounded-xl border bg-card/70 p-4 transition-colors hover:border-primary/30"
              >
                <span className="flex size-9 items-center justify-center rounded-lg border border-primary/25 bg-primary/10 text-primary-bright">
                  <Icon aria-hidden className="size-4.5 transition-transform duration-300 group-hover:scale-110" />
                </span>
                <p className="mt-4 font-heading text-lg font-bold lg:text-xl">{tile.title}</p>
                <p className="mt-1 text-xs leading-relaxed font-medium text-muted-foreground">{tile.text}</p>
              </motion.li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2.5 border-t px-5 py-3.5 text-xs font-medium text-muted-foreground">
          <span aria-hidden className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60" />
            <span className="relative inline-flex size-2 rounded-full bg-accent" />
          </span>
          {panel.note}
        </div>
      </div>
    </motion.div>
  );
}
