import type { ReactNode } from "react";
import { cn } from "../cn";

const VARIANT = {
  glow: "border-primary/30 bg-primary/10 text-primary-bright shadow-[0_0_20px_-4px_var(--glow-primary)]",
  muted: "border-transparent bg-muted text-muted-foreground",
  outline: "border-border text-foreground",
} as const;

/** A small pill label: an eyebrow over the hero, "soon" on a card. */
export function Badge({
  variant = "glow",
  className,
  children,
}: {
  variant?: keyof typeof VARIANT;
  className?: string;
  children: ReactNode;
}) {
  return (
    <span
      className={cn(
        "inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium [&>svg]:size-3.5",
        VARIANT[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
