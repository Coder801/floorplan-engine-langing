import { ArrowDownIcon, ArrowRightIcon, CheckIcon, FileInputIcon } from "lucide-react";
import { Badge } from "@/ui/Badge";
import { Reveal } from "@/ui/Reveal";
import { Section } from "@/ui/Section";
import { SectionHeading } from "@/ui/SectionHeading";
import type { SectionProps } from "../types";

// One entry point: the design project (input card) → an arrow → everything that comes out of it.
export function Idea({ content }: SectionProps) {
  const { idea } = content;
  return (
    <Section labelledBy="idea-title">
      <SectionHeading id="idea-title" eyebrow={idea.eyebrow} title={idea.title} lead={idea.lead} align="split" />
      <div className="grid items-center gap-6 lg:grid-cols-[1fr_auto_1.5fr]">
        <Reveal className="h-full">
          <div className="relative flex h-full flex-col overflow-hidden rounded-3xl border bg-card p-8 shadow-surface">
            <div
              aria-hidden
              className="pointer-events-none absolute -top-16 -right-16 size-56 rounded-full bg-linear-to-br from-primary to-secondary opacity-15 blur-3xl"
            />
            <Badge>{idea.input.label}</Badge>
            <span className="mt-6 grid size-14 place-items-center rounded-2xl bg-linear-to-br from-primary to-secondary text-white shadow-lg">
              <FileInputIcon aria-hidden className="size-6" />
            </span>
            <h3 className="mt-6 font-heading text-2xl font-semibold">{idea.input.title}</h3>
            <p className="mt-3 leading-relaxed text-muted-foreground">{idea.input.text}</p>
          </div>
        </Reveal>

        <div aria-hidden className="grid place-items-center">
          <span className="grid size-12 place-items-center rounded-full border text-primary-bright shadow-surface glass">
            <ArrowDownIcon className="size-5 lg:hidden" />
            <ArrowRightIcon className="hidden size-5 lg:block" />
          </span>
        </div>

        <Reveal delay={0.1} className="h-full">
          <div className="h-full rounded-3xl p-8 glass-strong">
            <Badge variant="muted">{idea.outputs.label}</Badge>
            <ul className="mt-6 grid gap-x-6 gap-y-3.5 sm:grid-cols-2">
              {idea.outputs.items.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-primary/15">
                    <CheckIcon aria-hidden className="size-3 text-primary-bright" />
                  </span>
                  <span className="text-sm text-foreground/85 sm:text-base">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
