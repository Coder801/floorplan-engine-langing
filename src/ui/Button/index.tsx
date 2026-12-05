import { ArrowRightIcon } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "../cn";

// A link styled as the template's button. The landing has no forms: every button is a link
// (an anchor on the page or the Shtroba app).
const VARIANT = {
  gradient:
    "bg-[linear-gradient(110deg,var(--color-primary),var(--color-secondary)_50%,var(--color-primary))] bg-[length:200%_100%] text-white shadow-[0_8px_32px_-8px_var(--glow-primary)] hover:-translate-y-px hover:bg-[position:100%_0] hover:shadow-[0_12px_40px_-8px_var(--glow-primary)]",
  glass: "text-foreground shadow-surface glass hover:border-primary/30",
  outline: "border border-border text-foreground hover:border-primary/40 hover:bg-muted/60",
  ghost: "text-foreground hover:bg-muted/60",
} as const;

const SIZE = {
  md: "h-10 px-5 text-sm",
  lg: "h-12 px-7 text-base",
  xl: "h-13 px-8 text-base sm:h-14 sm:px-10",
} as const;

export function Button({
  href,
  variant = "gradient",
  size = "md",
  arrow = false,
  className,
  children,
}: {
  href: string;
  variant?: keyof typeof VARIANT;
  size?: keyof typeof SIZE;
  /** An arrow after the label that slides on hover. */
  arrow?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      className={cn(
        "group inline-flex shrink-0 items-center justify-center gap-2 rounded-full font-medium whitespace-nowrap transition-all duration-300 select-none [&_svg]:size-4 [&_svg]:shrink-0",
        VARIANT[variant],
        SIZE[size],
        className,
      )}
    >
      {children}
      {arrow ? (
        <ArrowRightIcon aria-hidden className="transition-transform duration-300 group-hover:translate-x-1" />
      ) : null}
    </a>
  );
}
