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

// The first screen: a flex row — eyebrow and a short title on the left half, the slider tilted
// in perspective right on the drawing paper (no backdrop) on the right half — with the slider's
// progress bars across the full width under both; then the lead with an arrow, buttons, facts.
// The slider has no controls: the drawing, the 3D model of the same flat and the estimate
// counted from it follow one another by a CSS animation (no client script); hover pauses it,
// reduced motion keeps the first slide.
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
      <Container className={styles.head}>
        <div className={styles.slider} role="group" aria-label={hero.slides.label}>
          <div className={styles.row}>
            <div className={styles.titles}>
              <p className={styles.eyebrow}>{hero.eyebrow}</p>
              <h1 id="hero-title" className={styles.title}>
                {hero.title}
              </h1>
            </div>
            <div className={styles.stage}>
              {SLIDES.map((id, i) => (
                <div key={id} className={styles.slide} style={{ "--i": i } as CSSProperties}>
                  <p className={styles.caption}>
                    <span className={styles.number}>{String(i + 1).padStart(2, "0")}</span>
                    {hero.slides[id]}
                  </p>
                  {slides[id]}
                </div>
              ))}
            </div>
          </div>
          <div className={styles.progress} aria-hidden="true">
            {SLIDES.map((id) => (
              <span key={id} />
            ))}
          </div>
        </div>
        <div className={styles.intro}>
          <svg className={styles.arrow} viewBox="0 0 40 114" aria-hidden="true">
            <path d="M20 0V112M2 94Q20 96 20 112Q20 96 38 94" />
          </svg>
          <div className={styles.copy}>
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
        </div>
      </Container>
    </section>
  );
}
