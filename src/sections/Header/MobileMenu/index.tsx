"use client";

import { useEffect, useRef, type ReactNode } from "react";

// The phone menu: <details> opens it without script; this only closes it after a link is
// chosen, on Escape and on a click outside. The only client component of the page.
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
        if ((event.target as HTMLElement).closest("a") && ref.current) ref.current.open = false;
      }}
    >
      <summary aria-label={label}>
        <span />
      </summary>
      {children}
    </details>
  );
}
