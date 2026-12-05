import type { ReactNode } from "react";
import { cn } from "../cn";

/** A page section: anchor, vertical rhythm of the template and the page-width column. */
export function Section({
  id,
  labelledBy,
  className,
  children,
}: {
  id?: string;
  /** The id of the section's heading. */
  labelledBy: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={cn("relative py-20 lg:py-28", className)}>
      <div className="container-wide">{children}</div>
    </section>
  );
}
