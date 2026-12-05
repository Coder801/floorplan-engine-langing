import { BuildingIcon, CheckIcon, HomeIcon } from "lucide-react";
import { APP_URL, SECTION } from "@/config/site";
import { Badge } from "@/ui/Badge";
import { Button } from "@/ui/Button";
import { cn } from "@/ui/cn";
import { RevealStagger, StaggerItem } from "@/ui/Reveal";
import { Section } from "@/ui/Section";
import { SectionHeading } from "@/ui/SectionHeading";
import type { SectionProps } from "../types";

const ICON = { home: HomeIcon, studio: BuildingIcon } as const;

// Two modes. The open one is highlighted and has a button; a card with `cta: null` (studios,
// "soon") has neither.
export function Audiences({ content }: SectionProps) {
  const { audiences } = content;
  return (
    <Section id={SECTION.audiences} labelledBy="audiences-title">
      <SectionHeading id="audiences-title" eyebrow={audiences.eyebrow} title={audiences.title} lead={audiences.lead} />
      <RevealStagger className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {audiences.items.map((item) => {
          const Icon = ICON[item.kind];
          const open = item.cta !== null;
          return (
            <StaggerItem key={item.kind} className="h-full">
              <article
                className={cn(
                  "relative flex h-full flex-col overflow-hidden rounded-3xl border bg-card p-8 lg:p-10",
                  open ? "border-primary/50 shadow-[0_0_60px_-16px_var(--glow-primary)]" : "shadow-surface",
                )}
              >
                {open ? (
                  <div
                    aria-hidden
                    className="absolute inset-x-0 -top-px mx-auto h-px w-2/3 bg-linear-to-r from-transparent via-primary to-transparent"
                  />
                ) : null}
                <div className="flex items-center justify-between gap-4">
                  <span
                    className={cn(
                      "grid size-12 place-items-center rounded-xl",
                      open ? "bg-linear-to-br from-primary to-secondary text-white shadow-lg" : "bg-muted text-muted-foreground",
                    )}
                  >
                    <Icon aria-hidden className="size-5" />
                  </span>
                  <Badge variant={open ? "glow" : "muted"}>{item.tag}</Badge>
                </div>
                <h3 className="mt-6 font-heading text-2xl font-semibold">{item.title}</h3>
                <p className="mt-2 text-muted-foreground">{item.text}</p>
                <ul className="mt-6 flex flex-col gap-3">
                  {item.points.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span
                        className={cn(
                          "mt-0.5 flex size-4.5 shrink-0 items-center justify-center rounded-full",
                          open ? "bg-primary/15" : "bg-muted",
                        )}
                      >
                        <CheckIcon
                          aria-hidden
                          className={cn("size-3", open ? "text-primary-bright" : "text-muted-foreground")}
                        />
                      </span>
                      <span className="text-sm text-foreground/85">{point}</span>
                    </li>
                  ))}
                </ul>
                {item.cta ? (
                  <Button href={APP_URL} size="lg" arrow className="mt-8 w-full sm:w-fit">
                    {item.cta}
                  </Button>
                ) : null}
              </article>
            </StaggerItem>
          );
        })}
      </RevealStagger>
    </Section>
  );
}
