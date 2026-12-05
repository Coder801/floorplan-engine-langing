import { SECTION } from "@/config/site";
import { Section } from "@/ui/Section";
import { SectionHeader } from "@/ui/SectionHeader";
import type { SectionProps } from "../types";
import styles from "./Steps.module.css";

export function Steps({ content }: SectionProps) {
  const { steps } = content;
  return (
    <Section id={SECTION.how} tone="raised">
      <SectionHeader id={`${SECTION.how}-title`} eyebrow={steps.eyebrow} title={steps.title} lead={steps.lead} />
      <ol className={styles.steps}>
        {steps.items.map((step, index) => (
          <li key={step.title} className={styles.step}>
            <span className={styles.number}>{String(index + 1).padStart(2, "0")}</span>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
