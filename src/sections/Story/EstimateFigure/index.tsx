import type { Content } from "@/content";
import styles from "./EstimateFigure.module.css";

// The estimate card of the hero collage: the first section of an estimate counted from the
// hero drawing (rough-in works) as a small table, and the note under it. Quantities only:
// prices depend on the crew, the landing does not invent them.
export function EstimateFigure({ labels }: { labels: Content["estimate"] }) {
  const [open] = labels.sheets;
  if (!open) return null;
  return (
    <div className={styles.estimate}>
      <table className={styles.table}>
        <caption className={styles.section}>{open.title}</caption>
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
          {open.rows.map((row) => (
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
  );
}
