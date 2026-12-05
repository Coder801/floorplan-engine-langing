import { SECTION } from "@/config/site";
import { Section } from "@/ui/Section";
import { SectionHeading } from "@/ui/SectionHeading";
import type { SectionProps } from "../types";
import { StepCard } from "./StepCard";

// Four steps as the template's stacked cards: each sticks under the navbar and recedes as the
// next one scrolls over it.
export function Steps({ content }: SectionProps) {
  const { steps } = content;
  return (
    <Section id={SECTION.how} labelledBy="steps-title">
      <SectionHeading id="steps-title" eyebrow={steps.eyebrow} title={steps.title} lead={steps.lead} />
      <ol className="flex flex-col gap-6">
        {steps.items.map((step, i) => (
          <StepCard key={step.title} step={step} index={i} />
        ))}
      </ol>
    </Section>
  );
}
