import type { CSSProperties } from "react";
import type { Content } from "@/content";
import styles from "./EstimateFigure.module.css";

// The estimate of chapter 6: its sheets (rough-in, finishing, materials) as a stack of cards,
// the first in front and readable whole, the others peeking out behind it up and to the left.
// Phones keep only the one in front (Story.module.css).
// Quantities only: prices depend on the crew, the landing does not invent them.
export function EstimateFigure({ labels }: { labels: Content["estimate"] }) {
  return (
    <div
      className={styles.estimate}
      style={{ "--count": labels.sheets.length } as CSSProperties}
      aria-label={labels.caption}
      role="group"
    >
      {labels.sheets.map((sheet, depth) => (
        <div
          key={sheet.title}
          className={styles.sheet}
          style={{ "--depth": depth } as CSSProperties}
          data-part="estimate-sheet"
          data-depth={depth}
        >
          <table className={styles.table}>
            <caption className={styles.section}>{sheet.title}</caption>
            <thead>
              <tr>
                <th scope="col">{labels.columns.item}</th>
                <th scope="col">{labels.columns.unit}</th>
                <th scope="col" className={styles.qty}>
                  {labels.columns.qty}
                </th>
              </tr>
            </thead>
            <tbody>
              {sheet.rows.map((row) => (
                <tr key={row.item}>
                  <td>{row.item}</td>
                  <td className={styles.unit}>{row.unit}</td>
                  <td className={styles.qty}>{row.qty}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {depth === 0 && <p className={styles.note}>{labels.note}</p>}
        </div>
      ))}
    </div>
  );
}
