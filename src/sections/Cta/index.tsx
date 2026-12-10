import { APP_URL, SECTION } from "@/config/site";
import { Button } from "@/ui/Button";
import { Container } from "@/ui/Container";
import type { SectionProps } from "../types";
import styles from "./Cta.module.css";

export function Cta({ content }: SectionProps) {
  const { cta } = content;
  return (
    <section id={SECTION.start} className={styles.cta} aria-labelledby="cta-title">
      <Container>
        <div className={styles.panel}>
          <div className={styles.copy}>
            <h2 id="cta-title">{cta.title}</h2>
            <p>{cta.text}</p>
          </div>
          <Button href={APP_URL} size="lg" arrow>
            {cta.button}
          </Button>
        </div>
      </Container>
    </section>
  );
}
