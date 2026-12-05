import { cn } from "../cn";

// The template's aurora: soft colour blobs behind the content (pure CSS). Place inside a
// `relative` parent. Animated on desktop only: moving a huge blurred layer freezes phone GPUs.
export function Aurora({ className, strong = false }: { className?: string; strong?: boolean }) {
  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      <div
        className={cn(
          "absolute -top-1/4 left-1/2 h-[80vh] w-[90vw] -translate-x-1/2 rounded-full bg-aurora blur-3xl lg:animate-aurora",
          strong ? "opacity-90 dark:opacity-80" : "opacity-70 dark:opacity-50",
        )}
      />
    </div>
  );
}

/** The faint grid of the template, fading out from the middle. */
export function Grid({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 bg-grid mask-[radial-gradient(ellipse_70%_60%_at_50%_30%,black,transparent)]",
        className,
      )}
    />
  );
}
