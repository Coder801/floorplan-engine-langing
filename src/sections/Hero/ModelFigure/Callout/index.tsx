import type { CSSProperties } from "react";
import styles from "./Callout.module.css";

type Props = {
  /** Breaker group, "QF1". */
  group: string;
  /** What the line feeds, "Living room lighting". */
  title: string;
  /** Cable brand and section, "VVGng-LS 3×1.5 mm²". */
  cable: string;
  /** The route and the length with the local decimal sign and unit: "ceiling run · 3.0 m". */
  route: string;
  /** Light lines are warm yellow, socket lines neutral grey. */
  kind: "light" | "socket";
  /** The anchor on the cable, in % of the picture it is laid over. */
  x: number;
  y: number;
  /** Place in the entrance order: callouts drop in one after another. */
  order?: number;
};

// A callout over a cable on the 3D picture: a dot on the line and a card above it whose arrow
// points at the dot. Fixed type size, ignores the mouse.
export function Callout({ group, title, cable, route, kind, x, y, order = 0 }: Props) {
  const anchor = { left: `${x}%`, top: `${y}%` } as CSSProperties;
  return (
    <span className={styles.anchor} data-kind={kind} data-order={order} style={anchor}>
      <span className={styles.dot} />
      <span className={styles.card}>
        <span className={styles.title}>
          {group} · {title}
        </span>
        <span className={styles.cable}>{cable}</span>
        <span className={styles.route}>{route}</span>
      </span>
    </span>
  );
}
