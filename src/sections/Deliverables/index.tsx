import { SECTION } from "@/config/site";
import { ICONS } from "@/ui/icons";
import { RevealStagger, StaggerItem } from "@/ui/Reveal";
import { Section } from "@/ui/Section";
import { SectionHeading } from "@/ui/SectionHeading";
import { SpotlightCard } from "@/ui/SpotlightCard";
import type { SectionProps } from "../types";

// What the user gets: a grid of spotlight cards with gradient icon tiles.
export function Deliverables({ content }: SectionProps) {
  const { deliverables } = content;
  return (
    <Section id={SECTION.deliverables} labelledBy="deliverables-title">
      <SectionHeading
        id="deliverables-title"
        eyebrow={deliverables.eyebrow}
        title={deliverables.title}
        lead={deliverables.lead}
      />
      <RevealStagger className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {deliverables.items.map((item) => {
          const Icon = ICONS[item.icon];
          return (
            <StaggerItem key={item.title} className="h-full">
              <SpotlightCard className="h-full p-6">
                <span className="relative grid size-12 place-items-center rounded-xl border border-primary/25 bg-primary/10 text-primary-bright">
                  <Icon aria-hidden className="size-5 transition-transform duration-300 ease-out group-hover:scale-125" />
                </span>
                <h3 className="relative mt-5 font-heading text-lg font-semibold">{item.title}</h3>
                <p className="relative mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
              </SpotlightCard>
            </StaggerItem>
          );
        })}
      </RevealStagger>
    </Section>
  );
}
