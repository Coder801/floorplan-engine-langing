import { APP_URL, SECTION } from "@/config/site";
import { Button } from "@/ui/Button";
import { Icon } from "@/ui/Icon";
import { Section } from "@/ui/Section";
import { SectionHeader } from "@/ui/SectionHeader";
import type { SectionProps } from "../types";
import styles from "./Pricing.module.css";

// The launch plans: the free version (analysis by an engineer) and the paid one that comes later.
// No numbers here: the paid price is not set yet. A plan without timing or cta is not launched.
export function Pricing({ content }: SectionProps) {
  const { pricing } = content;
  return (
    <Section id={SECTION.pricing}>
      <SectionHeader
        id={`${SECTION.pricing}-title`}
        eyebrow={pricing.eyebrow}
        title={pricing.title}
        lead={pricing.lead}
        align="center"
      />
      <div className={styles.grid}>
        {pricing.plans.map((plan) => (
          <article key={plan.name} className={styles.plan}>
            <header className={styles.head}>
              <span className={styles.tag}>{plan.tag}</span>
              <h3>{plan.name}</h3>
              <p className={styles.price}>{plan.price}</p>
            </header>
            <p className={styles.text}>{plan.text}</p>
            <ul className={styles.points}>
              {plan.points.map((point) => (
                <li key={point}>
                  <Icon name="check" size={18} />
                  {point}
                </li>
              ))}
            </ul>
            {plan.timing && (
              <p className={styles.timing}>
                <Icon name="clock" size={18} />
                {plan.timing}
              </p>
            )}
            {plan.cta && (
              <Button href={APP_URL} variant="secondary" arrow>
                {plan.cta}
              </Button>
            )}
          </article>
        ))}
      </div>
      <p className={styles.footnote}>{pricing.footnote}</p>
    </Section>
  );
}
