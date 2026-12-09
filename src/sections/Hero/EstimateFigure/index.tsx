import type { CSSProperties } from "react";
import type { Content } from "@/content";
import { Sheet } from "../Sheet";
import styles from "./EstimateFigure.module.css";

// The estimate slide: a still stack of sheets counted from the hero drawing (rough-in works,
// finishing works, materials), the first in front and each next one shifted down and to the
// right, so their title blocks show under it. Quantities only: prices depend on the crew, the
// landing does not invent them.
export function EstimateFigure({ labels }: { labels: Content["estimate"] }) {
  const count = labels.sheets.length;
  return (
    <div className={styles.deck}>
      <div className={styles.stack}>
      {labels.sheets.map((sheet, i) => (
        <div
          key={sheet.title}
          className={styles.card}
          style={{ "--i": i, "--rest": count - 1 - i, zIndex: count - i } as CSSProperties}
        >
          <Sheet title={sheet.title} mark={`${i + 1}/${count}`}>
            <div className={styles.body}>
              <table className={styles.table}>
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
              <p className={styles.note}>{labels.note}</p>
            </div>
          </Sheet>
        </div>
      ))}
      </div>
    </div>
  );
}
