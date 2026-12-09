import type { CSSProperties, ReactNode } from "react";
import { APP_URL, SECTION } from "@/config/site";
import { Button } from "@/ui/Button";
import { Container } from "@/ui/Container";
import { Icon } from "@/ui/Icon";
import type { SectionProps } from "../types";
import { EstimateFigure } from "./EstimateFigure";
import styles from "./Hero.module.css";
import { ModelFigure } from "./ModelFigure";
import { PlanFigure } from "./PlanFigure";
import { Sheet } from "./Sheet";

// The first screen on drawing paper, one composition in two columns: the copy (eyebrow, title,
// lead, actions, facts) on the left, the slider on the right; on narrow screens the slider drops
// under the copy, so the primary action is reached before the drawing. The slider has no
// controls: the drawing, the 3D model of the same flat and the estimate counted from it lie in
// a stack of sheets, and the top one goes to the back in turn (a CSS animation, no client
// script). Each sheet names itself and its place ("01/03") in its title block, and a progress
// line runs along its bottom edge while it is on top. Hover pauses it, reduced motion keeps the
// first sheet on top.
const SLIDES = ["plan", "model", "estimate"] as const;

export function Hero({ content }: SectionProps) {
  const { hero } = content;
  const slides: Record<(typeof SLIDES)[number], { caption: string; bleed?: boolean; art: ReactNode }> = {
    plan: { caption: content.figure.caption, art: <PlanFigure labels={content.figure} /> },
    model: { caption: content.model.note, bleed: true, art: <ModelFigure labels={content.model} /> },
    estimate: { caption: content.estimate.caption, art: <EstimateFigure labels={content.estimate} /> },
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
          {SLIDES.map((id, i) => (
            <div key={id} className={styles.slide} style={{ "--i": i } as CSSProperties}>
              <Sheet
                title={hero.slides[id]}
                caption={slides[id].caption}
                index={i + 1}
                count={SLIDES.length}
                bleed={slides[id].bleed}
              >
                {slides[id].art}
              </Sheet>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
