import { RevealStagger, StaggerItem } from "@/ui/Reveal";
import { Section } from "@/ui/Section";
import { SectionHeading } from "@/ui/SectionHeading";
import type { SectionProps } from "../types";

// Why the drawings can be trusted: four numbered glass cards.
export function Principles({ content }: SectionProps) {
  const { principles } = content;
  return (
    <Section labelledBy="principles-title">
      <SectionHeading id="principles-title" eyebrow={principles.eyebrow} title={principles.title} align="left" />
      <RevealStagger className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {principles.items.map((item, i) => (
          <StaggerItem key={item.title} className="h-full">
            <article className="h-full rounded-2xl p-6 shadow-surface glass">
              <span aria-hidden className="font-heading text-3xl font-bold text-gradient">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 font-heading text-lg font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
            </article>
          </StaggerItem>
        ))}
      </RevealStagger>
    </Section>
  );
}
