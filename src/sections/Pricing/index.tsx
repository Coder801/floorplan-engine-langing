import { CheckIcon, ClockIcon, SparklesIcon } from "lucide-react";
import { APP_URL, SECTION } from "@/config/site";
import { Badge } from "@/ui/Badge";
import { Button } from "@/ui/Button";
import { cn } from "@/ui/cn";
import { RevealStagger, StaggerItem } from "@/ui/Reveal";
import { Section } from "@/ui/Section";
import { SectionHeading } from "@/ui/SectionHeading";
import type { SectionProps } from "../types";

// The free version (now) and the paid one ("soon") as the template's pricing cards. A plan that
// can be started (`cta`) is highlighted; without `timing` / `cta` — no deadline and no button.
export function Pricing({ content }: SectionProps) {
  const { pricing } = content;
  return (
    <Section id={SECTION.pricing} labelledBy="pricing-title">
      <SectionHeading id="pricing-title" eyebrow={pricing.eyebrow} title={pricing.title} lead={pricing.lead} />
      <RevealStagger className="mx-auto grid max-w-5xl grid-cols-1 gap-6 lg:grid-cols-2 lg:items-stretch">
        {pricing.plans.map((plan) => {
          const open = plan.cta !== null;
          return (
            <StaggerItem key={plan.name} className="h-full">
              <article
                className={cn(
                  "relative flex h-full flex-col rounded-3xl border bg-card p-8 transition-all duration-300",
                  open ? "border-primary/50 shadow-[0_0_60px_-16px_var(--glow-primary)]" : "hover:border-primary/25",
                )}
              >
                {open ? (
                  <div
                    aria-hidden
                    className="absolute inset-x-0 -top-px mx-auto h-px w-2/3 bg-linear-to-r from-transparent via-primary to-transparent"
                  />
                ) : null}
                <Badge
                  variant={open ? "glow" : "muted"}
                  className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-background"
                >
                  {open ? <SparklesIcon aria-hidden /> : null}
                  {plan.tag}
                </Badge>

                <h3 className="font-heading text-lg font-semibold">{plan.name}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground">{plan.text}</p>
                <p className={cn("mt-6 font-heading text-4xl font-semibold sm:text-5xl", open && "text-gradient")}>
                  {plan.price}
                </p>
                {plan.timing ? (
                  <p className="mt-2 flex items-center gap-2 text-sm font-medium text-accent-foreground dark:text-accent">
                    <ClockIcon aria-hidden className="size-4" />
                    {plan.timing}
                  </p>
                ) : null}

                {plan.cta ? (
                  <Button href={APP_URL} size="lg" arrow className="mt-7 w-full">
                    {plan.cta}
                  </Button>
                ) : null}

                <ul className="mt-8 flex flex-col gap-3">
                  {plan.points.map((point) => (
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
              </article>
            </StaggerItem>
          );
        })}
      </RevealStagger>
      <p className="mt-10 text-center text-sm text-muted-foreground">{pricing.footnote}</p>
    </Section>
  );
}
