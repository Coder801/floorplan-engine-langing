import { SECTION } from "@/config/site";
import { Icon } from "@/ui/Icon";
import { Section } from "@/ui/Section";
import { SectionHeader } from "@/ui/SectionHeader";
import type { SectionProps } from "../types";
import styles from "./Deliverables.module.css";

export function Deliverables({ content }: SectionProps) {
  const { deliverables } = content;
  return (
    <Section id={SECTION.deliverables}>
      <SectionHeader
        id={`${SECTION.deliverables}-title`}
        eyebrow={deliverables.eyebrow}
        title={deliverables.title}
        lead={deliverables.lead}
      />
      <ul className={styles.grid}>
        {deliverables.items.map((item) => (
          <li key={item.title} className={styles.card}>
            <span className={styles.icon}>
              <Icon name={item.icon} />
            </span>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
