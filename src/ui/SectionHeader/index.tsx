import styles from "./SectionHeader.module.css";

type Props = { id: string; eyebrow: string; title: string; lead?: string; align?: "start" | "center" };

/** The eyebrow, h2 and lead every section starts with. `id` names the heading for aria-labelledby. */
export function SectionHeader({ id, eyebrow, title, lead, align = "start" }: Props) {
  return (
    <header className={`${styles.header} ${styles[align]}`}>
      <p className={styles.eyebrow}>{eyebrow}</p>
      <h2 id={id} className={styles.title}>
        {title}
      </h2>
      {lead && <p className={styles.lead}>{lead}</p>}
    </header>
  );
}
