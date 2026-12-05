import { Reveal } from "../Reveal";
import { TextReveal } from "../TextReveal";
import { cn } from "../cn";

// The template's section header: an eyebrow between gradient hairlines, the h2 rising word by
// word and the lead under it. "split" puts the lead beside the title on wide screens.
export function SectionHeading({
  id,
  eyebrow,
  title,
  lead,
  align = "center",
  className,
}: {
  /** The h2 id: the section points aria-labelledby at it. */
  id: string;
  eyebrow?: string;
  title: string;
  lead?: string;
  align?: "center" | "left" | "split";
  className?: string;
}) {
  const centered = align === "center";
  const label = eyebrow ? (
    <Reveal>
      <span className="flex items-center gap-3">
        {centered ? <span aria-hidden className="h-px w-8 shrink-0 rotate-180 rule-gradient sm:w-12" /> : null}
        <span className="text-xs font-semibold tracking-widest text-primary-bright uppercase">{eyebrow}</span>
        <span aria-hidden className="h-px w-8 shrink-0 rule-gradient sm:w-12" />
      </span>
    </Reveal>
  ) : null;
  const heading = (
    <h2 id={id} className="font-heading text-3xl font-semibold sm:text-4xl lg:text-5xl">
      <TextReveal>{title}</TextReveal>
    </h2>
  );
  const deck = lead ? (
    <Reveal delay={0.15}>
      <p className="text-base text-balance text-muted-foreground sm:text-lg">{lead}</p>
    </Reveal>
  ) : null;

  if (align === "split") {
    return (
      <div
        className={cn(
          "mb-12 flex flex-col gap-5 lg:mb-16 lg:flex-row lg:items-end lg:justify-between lg:gap-16",
          className,
        )}
      >
        <div className="flex max-w-2xl flex-col items-start gap-4">
          {label}
          {heading}
        </div>
        {deck ? <div className="max-w-md lg:pb-1.5">{deck}</div> : null}
      </div>
    );
  }

  return (
    <div
      className={cn(
        "mb-12 flex flex-col gap-4 lg:mb-16",
        centered ? "mx-auto max-w-3xl items-center text-center" : "max-w-2xl items-start",
        className,
      )}
    >
      {label}
      {heading}
      {deck}
    </div>
  );
}
