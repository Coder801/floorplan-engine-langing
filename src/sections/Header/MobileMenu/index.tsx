"use client";

import { useEffect, useRef, type ReactNode } from "react";

// The phone menu: <details> opens it without script; this only closes it after a link or a
// panel button is chosen, on Escape and on a click outside. A control inside [data-keep-open]
// (the theme button) leaves it open, so its effect is seen.
export function MobileMenu({ className, label, children }: { className?: string; label: string; children: ReactNode }) {
  const ref = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const close = (event: Event) => {
      const menu = ref.current;
      if (!menu?.open) return;
      if (event instanceof KeyboardEvent ? event.key === "Escape" : !menu.contains(event.target as Node)) {
        menu.open = false;
      }
    };
    document.addEventListener("keydown", close);
    document.addEventListener("click", close);
    return () => {
      document.removeEventListener("keydown", close);
      document.removeEventListener("click", close);
    };
  }, []);

  return (
    <details
      ref={ref}
      className={className}
      onClick={(event) => {
        const target = event.target as HTMLElement;
        if (target.closest("[data-keep-open]") && !target.closest("a")) return;
        if (target.closest("a, button") && ref.current) ref.current.open = false;
      }}
    >
      <summary aria-label={label}>
        <span />
      </summary>
      {children}
    </details>
  );
}
