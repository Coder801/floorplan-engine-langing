import { SECTION } from "@/config/site";
import { Section } from "@/ui/Section";
import { SectionHeader } from "@/ui/SectionHeader";
import type { SectionProps } from "../types";
import styles from "./Principles.module.css";

export function Principles({ content }: SectionProps) {
  const { principles } = content;
  return (
    <Section id={SECTION.principles}>
      <SectionHeader id={`${SECTION.principles}-title`} eyebrow={principles.eyebrow} title={principles.title} />
      <dl className={styles.grid}>
        {principles.items.map((item) => (
          <div key={item.title} className={styles.item}>
            <dt>{item.title}</dt>
            <dd>{item.text}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
