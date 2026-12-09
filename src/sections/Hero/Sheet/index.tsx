import type { ReactNode } from "react";
import { BRAND } from "@/config/site";
import styles from "./Sheet.module.css";

type Props = {
  children: ReactNode;
  /** The slide's name, bold in the title block: "Drawing". */
  title: string;
  /** What the sheet shows, after the name: "Wiring plan collected from the design project". */
  caption: string;
  /** The sheet's place in the album: 1-based, and the number of sheets. */
  index: number;
  count: number;
  /** The art fills the frame edge to edge, without padding; it gets a size container. */
  bleed?: boolean;
};

const pad = (n: number) => String(n).padStart(2, "0");

// One sheet of the hero album: a frame with the art centred in it and the title block (brand,
// name and caption, "01/03") underneath; on a phone the caption is left out. A thin progress line runs along the bottom edge while
// the sheet is on top of the stack. It fills its slide, so all slides are one size.
export function Sheet({ children, title, caption, index, count, bleed }: Props) {
  return (
    <figure className={styles.sheet}>
      <div className={bleed ? `${styles.art} ${styles.bleed}` : styles.art}>{children}</div>
      <figcaption className={styles.stamp}>
        <span className={styles.brand}>{BRAND}</span>
        <span className={styles.caption}>
          <b className={styles.title}>{title}</b>
          <span className={styles.more}> · {caption}</span>
        </span>
        <span className={styles.mark}>
          <span className={styles.index}>{pad(index)}</span>/{pad(count)}
        </span>
      </figcaption>
      <span className={styles.progress} aria-hidden="true" />
    </figure>
  );
}
