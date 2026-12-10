import styles from "./Ruler.module.css";

// A drawing's scale along the left edge of the page: ticks on the page grid's lines
// (theme/global.css: a major cell of 120 px is 1000 mm here, a minor one of 24 px is 200 mm) and
// the millimetres at every major line. It drifts with the grid, so the page reads as a sheet on
// a drafting table. Decoration only: hidden from screen readers and on narrow screens.

const MAJOR_MM = 1000;
// Enough cells for a tall screen and the grid's drift
const CELLS = 24;

export function Ruler() {
  return (
    <div className={styles.ruler} aria-hidden="true">
      <ol className={styles.strip}>
        {Array.from({ length: CELLS }, (_, i) => (
          <li key={i}>{(i * MAJOR_MM) / 10}</li>
        ))}
      </ol>
    </div>
  );
}
