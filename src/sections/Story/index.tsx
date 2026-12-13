import { APP_URL, SECTION } from "@/config/site";
import { Button } from "@/ui/Button";
import { Container } from "@/ui/Container";
import { Icon } from "@/ui/Icon";
import type { SectionProps } from "../types";
import { Callout } from "./Callout";
import { DesignSheet } from "./DesignSheet";
import { Dimensions } from "./Dimensions";
import { EstimateFigure } from "./EstimateFigure";
import { ModelView } from "./ModelView";
import { PlanFigure } from "./PlanFigure";
import { ReadingLayer } from "./ReadingLayer";
import styles from "./Story.module.css";
import { StoryMotion } from "./StoryMotion";

const number = (index: number) => String(index).padStart(2, "0");

/** Runs as the section is parsed: data-motion on the section (StoryMotion keeps it on) */
const MOTION_SCRIPT = `document.currentScript.parentElement.setAttribute("data-motion","")`;

// The first screen and the scroll story under it, as one section. The first screen is centred
// copy filling the screen, the navigator on its bottom edge. Scrolling lifts the navigator up to
// the header and pins it there with the stage under it: each stop of the scroll plays one chapter's scene — the design sheet
// is uploaded, read and checked, questions get answers, the walls rise into a 3D model with its
// wiring, the model folds back into the electrical drawing, and the estimate comes out of it —
// and the chapters' text cards scroll over the pinned stage, one stop per chapter. Every layer of the stage shares
// one geometry (plan.ts), so one turns into the next where it stands.
//
// All of it is server HTML. Without script the captions are a plain list under a still stage
// (the design sheet); StoryMotion switches on the pinned layout and drives it. The stage repeats
// the captions in pictures, so it is hidden from screen readers.
export function Story({ content }: SectionProps) {
  const { hero, story } = content;
  const { light, socket } = content.model.cables;

  return (
    <StoryMotion className={styles.story} aria-labelledby="hero-title">
      {/* The pinned layout from the first paint, not from hydration: switched on after it, the
          first screen grew to the screen's height under the visitor's eyes and the stage jumped
          down. Only with script, as before: without it the page stays a plain list */}
      <script dangerouslySetInnerHTML={{ __html: MOTION_SCRIPT }} />
      <Container className={styles.hero}>
        <p className={styles.eyebrow}>{hero.eyebrow}</p>
        <h1 id="hero-title" className={styles.title}>
          {hero.title}
        </h1>
        <p className={styles.lead}>{hero.lead}</p>
        {/* data-hero-actions: once they leave the screen, the header shows the upload button */}
        <div className={styles.actions} data-hero-actions>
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
        {/* The scroll cue: a mouse with a rolling wheel on the first screen's bottom edge, so it
            is clear the page goes on; a click scrolls to the story */}
        <a href={`#${SECTION.how}`} className={styles.scrollCue} aria-label={hero.scroll}>
          <span className={styles.mouse} aria-hidden="true">
            <span className={styles.wheel} />
          </span>
        </a>
      </Container>

      {/* The navigator: the step in focus is marked, a click scrolls to a step. Sticky on its
          own, over the cards, so a card leaving the screen slides under it. It sits outside the
          track and, with script, the section lays out no box of its own (display: contents), so
          it stays under the header past the story, until the footer. Its line runs from the
          screen's left edge to its right: a lead-in before step 1 and a tail after step 6 */}
      <div className={styles.stepsBar}>
        <Container>
          <nav className={styles.steps} aria-label={story.label}>
            <span className={styles.edge} data-edge="lead" aria-hidden="true" />
            <ol>
              {story.chapters.map((chapter, i) => (
                <li key={chapter.label}>
                  <a href={`#${SECTION.how}`} data-step={i + 1}>
                    <span className={styles.stepNumber}>{number(i + 1)}</span>
                    <span className={styles.stepLabel}>{chapter.label}</span>
                  </a>
                </li>
              ))}
            </ol>
            <span className={styles.edge} data-edge="tail" aria-hidden="true" />
          </nav>
        </Container>
      </div>

      <div id={SECTION.how} className={styles.track} data-track>
        <Container className={styles.viewport}>
          <div className={styles.stage} data-stage aria-hidden="true">
            <div className={styles.sheet}>
              <div className={styles.layer} data-part="design">
                <DesignSheet rooms={content.figure} caption={story.sheet.caption} />
              </div>
              <ReadingLayer labels={story.reading} />
              <div className={`${styles.layer} ${styles.model}`} data-part="model">
                <ModelView alt={content.model.caption} />
              </div>
              <div className={`${styles.layer} ${styles.drawing}`} data-part="drawing">
                <PlanFigure labels={content.figure} />
              </div>
              <div className={styles.layer} data-part="dims">
                <Dimensions />
              </div>
              <div className={styles.callouts}>
                <span className={styles.anchor} data-anchor="light" data-part="callout">
                  <Callout group="QF1" kind="light" {...light} />
                </span>
                <span className={styles.anchor} data-anchor="socket" data-part="callout">
                  <Callout group="QF3" kind="socket" {...socket} />
                </span>
              </div>

              <div className={styles.file} data-part="file">
                <Icon name="file" size={20} />
                <span>{story.file}</span>
                <span className={styles.progress}>
                  <span data-part="file-progress" />
                </span>
              </div>
              <ol className={styles.questions}>
                {story.questions.map(({ q, a }) => (
                  <li key={q} className={styles.question} data-part="question">
                    <span>{q}</span>
                    <b className={styles.answer} data-part="answer">
                      {a}
                    </b>
                  </li>
                ))}
              </ol>
              <div className={styles.estimate} data-part="estimate">
                <EstimateFigure labels={content.estimate} />
              </div>
            </div>
          </div>
        </Container>

        <Container className={styles.captions}>
          {story.chapters.map((chapter, i) => (
            <article key={chapter.label} className={styles.caption} data-part="caption">
              {/* One box over the stage with script; without it display: contents, and the head
                  and the text are the caption grid's two columns */}
              <div className={styles.card}>
                <div className={styles.captionHead}>
                  <p className={styles.eyebrow}>
                    <span className={styles.chapterNumber}>{number(i + 1)}</span> {chapter.label}
                  </p>
                  <h2 className={styles.chapterTitle}>{chapter.title}</h2>
                </div>
                <div className={styles.chapterText}>
                  <p>{chapter.text}</p>
                </div>
              </div>
            </article>
          ))}
        </Container>
      </div>
    </StoryMotion>
  );
}
