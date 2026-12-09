import type { ReactNode } from "react";
import { APP_URL, SECTION } from "@/config/site";
import { Button } from "@/ui/Button";
import { Container } from "@/ui/Container";
import { Icon } from "@/ui/Icon";
import type { SectionProps } from "../types";
import { EstimateFigure } from "./EstimateFigure";
import styles from "./Hero.module.css";
import { ModelFigure } from "./ModelFigure";
import { PlanFigure } from "./PlanFigure";

// The first screen on drawing paper, one composition in two columns: the copy (eyebrow, title,
// lead, actions, facts) on the left, the collage on the right; on narrow screens the collage
// drops under the copy, so the primary action is reached before the drawing. The collage is
// one run of the product: the wiring drawing draws itself right on the paper (no frame), then
// the 3D model of the same flat and the estimate counted from it come in over it as cards. The
// whole stage fades out and the run starts again (a CSS animation, no client script). Hover
// pauses it, reduced motion shows the finished collage.
export function Hero({ content }: SectionProps) {
  const { hero } = content;

  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <Container className={styles.layout}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>{hero.eyebrow}</p>
          <h1 id="hero-title" className={styles.title}>
            {hero.title}
          </h1>
          <p className={styles.lead}>{hero.lead}</p>
          <div className={styles.actions}>
            <Button href={APP_URL} size="lg" arrow>
              {hero.primary}
            </Button>
            <Button href={`#${SECTION.how}`} size="lg" variant="secondary">
              {hero.secondary}
            </Button>
          </div>
          <ul className={styles.facts}>
            {hero.facts.map((fact) => (
              <li key={fact}>
                <Icon name="check" size={18} />
                {fact}
              </li>
            ))}
          </ul>
        </div>
        <div className={styles.stage} role="group" aria-label={hero.slides.label}>
          <figure className={styles.plan}>
            <Label index={1} title={hero.slides.plan} caption={content.figure.caption} />
            <PlanFigure labels={content.figure} />
          </figure>
          <figure className={`${styles.card} ${styles.model}`}>
            <Label index={2} title={hero.slides.model} />
            <div className={styles.shot}>
              <ModelFigure labels={content.model} />
            </div>
          </figure>
          <figure className={`${styles.card} ${styles.estimate}`}>
            <Label index={3} title={hero.slides.estimate} />
            <EstimateFigure labels={content.estimate} />
          </figure>
        </div>
      </Container>
    </section>
  );
}

// A piece's label: its number in the run, its name and, for the drawing, what it shows
function Label({ index, title, caption }: { index: number; title: string; caption?: ReactNode }) {
  return (
    <figcaption className={styles.label}>
      <span className={styles.number}>{String(index).padStart(2, "0")}</span>
      <b>{title}</b>
      {caption && <span className={styles.caption}>· {caption}</span>}
    </figcaption>
  );
}
