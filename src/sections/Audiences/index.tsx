import { APP_URL, SECTION } from "@/config/site";
import { Button } from "@/ui/Button";
import { Icon } from "@/ui/Icon";
import { Section } from "@/ui/Section";
import { SectionHeader } from "@/ui/SectionHeader";
import type { SectionProps } from "../types";
import styles from "./Audiences.module.css";

// "My renovation" and studios: the same project model, two modes of the app.
// A card without cta is an audience the app is not open to yet.
export function Audiences({ content }: SectionProps) {
  const { audiences } = content;
  return (
    <Section id={SECTION.audiences} tone="raised">
      <SectionHeader
        id={`${SECTION.audiences}-title`}
        eyebrow={audiences.eyebrow}
        title={audiences.title}
        lead={audiences.lead}
      />
      <div className={styles.grid}>
        {audiences.items.map((item) => (
          <article key={item.title} className={`${styles.card} ${styles[item.kind]}`}>
            <span className={styles.tag}>{item.tag}</span>
            <h3>{item.title}</h3>
            <p className={styles.text}>{item.text}</p>
            <ul className={styles.points}>
              {item.points.map((point) => (
                <li key={point}>
                  <Icon name="check" size={18} />
                  {point}
                </li>
              ))}
            </ul>
            {item.cta && (
              <Button href={APP_URL} arrow>
                {item.cta}
              </Button>
            )}
          </article>
        ))}
      </div>
    </Section>
  );
}
