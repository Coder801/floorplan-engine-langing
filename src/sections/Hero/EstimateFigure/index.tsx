import { BRAND } from "@/config/site";
import type { Content } from "@/content";
import styles from "./EstimateFigure.module.css";

// The estimate slide: materials and works counted from the hero drawing. Quantities only:
// prices depend on the crew, the landing does not invent them.
export function EstimateFigure({ labels }: { labels: Content["estimate"] }) {
  return (
    <figure className={styles.figure}>
      <table className={styles.table}>
        <caption className={styles.caption}>
          <span className={styles.captionRow}>
            <span className={styles.brand}>{BRAND}</span>
            {labels.caption}
          </span>
        </caption>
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
          {labels.rows.map((row) => (
            <tr key={row.item}>
              <td>{row.item}</td>
              <td className={styles.unit}>{row.unit}</td>
              <td className={styles.qty}>{row.qty}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <figcaption className={styles.note}>{labels.note}</figcaption>
    </figure>
  );
}
