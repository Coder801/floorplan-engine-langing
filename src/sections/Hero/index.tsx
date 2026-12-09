import type { CSSProperties } from "react";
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
// lead, actions, facts) on the left, the slider on the right; on narrow screens the slider drops
// under the copy, so the primary action is reached before the drawing. The slider has no
// controls: tabs above the sheets name the three outputs and show which one is on, and the
// drawing, the 3D model of the same flat and the estimate counted from it follow one another by
// a CSS animation (no client script); hover pauses it, reduced motion keeps the first slide.
const SLIDES = ["plan", "model", "estimate"] as const;

export function Hero({ content }: SectionProps) {
  const { hero } = content;
  const slides = {
    plan: <PlanFigure labels={content.figure} />,
    model: <ModelFigure labels={content.model} />,
    estimate: <EstimateFigure labels={content.estimate} />,
  };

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
        <div className={styles.slider} role="group" aria-label={hero.slides.label}>
          {/* Tabs name all three outputs; the shown one lights up and its bar fills */}
          <ol className={styles.tabs}>
            {SLIDES.map((id, i) => (
              <li key={id} className={styles.tab} style={{ "--i": i } as CSSProperties}>
                <span className={styles.number}>{String(i + 1).padStart(2, "0")}</span>
                {hero.slides[id]}
              </li>
            ))}
          </ol>
          <div className={styles.slides}>
            {SLIDES.map((id, i) => (
              <div key={id} className={styles.slide} style={{ "--i": i } as CSSProperties}>
                {slides[id]}
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
