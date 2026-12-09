import type { Content } from "@/content";
import styles from "./EstimateFigure.module.css";

// The estimate slide: an estimate counted from the hero drawing, as one sheet. Its sections
// (rough-in works, finishing works, materials) are named in a row over the table, the first one
// open. Quantities only: prices depend on the crew, the landing does not invent them.
export function EstimateFigure({ labels }: { labels: Content["estimate"] }) {
  const [open] = labels.sheets;
  if (!open) return null;
  return (
    <div className={styles.estimate}>
      <ul className={styles.sections}>
        {labels.sheets.map((sheet) => (
          <li key={sheet.title} className={sheet === open ? styles.open : undefined}>
            {sheet.title}
          </li>
        ))}
      </ul>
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
