import { SECTION } from "@/config/site";
import { Section } from "@/ui/Section";
import { SectionHeader } from "@/ui/SectionHeader";
import type { SectionProps } from "../types";
import styles from "./Faq.module.css";

// <details>: answers open without client JavaScript and stay in the HTML for search engines.
export function Faq({ content }: SectionProps) {
  const { faq } = content;
  return (
    <Section id={SECTION.faq}>
      <div className={styles.layout}>
        <SectionHeader id={`${SECTION.faq}-title`} eyebrow={faq.eyebrow} title={faq.title} />
        <div className={styles.list}>
          {faq.items.map((item) => (
            <details key={item.q} className={styles.item}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  );
}
