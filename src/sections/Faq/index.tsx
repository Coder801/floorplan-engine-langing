import { ChevronDownIcon } from "lucide-react";
import { SECTION } from "@/config/site";
import { Reveal } from "@/ui/Reveal";
import { Section } from "@/ui/Section";
import { SectionHeading } from "@/ui/SectionHeading";
import type { SectionProps } from "../types";

// Questions: the heading on the left, the list on a glass panel on the right. Items are <details>,
// so they open without JavaScript; `name` keeps one open at a time.
export function Faq({ content }: SectionProps) {
  const { faq } = content;
  return (
    <Section id={SECTION.faq} labelledBy="faq-title">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
        <SectionHeading id="faq-title" eyebrow={faq.eyebrow} title={faq.title} align="left" className="mb-0 lg:mb-0" />
        <Reveal delay={0.05}>
          <div className="rounded-3xl border px-6 glass-strong lg:px-8">
            {faq.items.map((item) => (
              <details key={item.q} name="faq" className="group border-b last:border-b-0">
                <summary className="flex cursor-pointer items-start justify-between gap-4 rounded-md py-5 text-left text-base font-medium transition-colors hover:text-primary-bright">
                  {item.q}
                  <ChevronDownIcon
                    aria-hidden
                    className="size-4 shrink-0 translate-y-1 text-muted-foreground transition-transform duration-200 group-open:rotate-180"
                  />
                </summary>
                <p className="pb-5 text-sm leading-relaxed text-muted-foreground">{item.a}</p>
              </details>
            ))}
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
