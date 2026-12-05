import { Icon } from "@/ui/Icon";
import { Section } from "@/ui/Section";
import { SectionHeader } from "@/ui/SectionHeader";
import type { SectionProps } from "../types";
import styles from "./Idea.module.css";

// One input, many outputs: the design project on the left, everything derived from it on the right.
export function Idea({ content }: SectionProps) {
  const { idea } = content;
  return (
    <Section id="idea">
      <SectionHeader id="idea-title" eyebrow={idea.eyebrow} title={idea.title} lead={idea.lead} />
      <div className={styles.flow}>
        <div className={styles.input}>
          <span className={styles.label}>{idea.input.label}</span>
          <h3>{idea.input.title}</h3>
          <p>{idea.input.text}</p>
        </div>
        <div className={styles.link} aria-hidden="true">
          <Icon name="arrow" size={28} />
        </div>
        <div className={styles.outputs}>
          <span className={styles.label}>{idea.outputs.label}</span>
          <ol>
            {idea.outputs.items.map((item, index) => (
              <li key={item}>
                <span className={styles.index}>{String(index + 1).padStart(2, "0")}</span>
                {item}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Section>
  );
}
