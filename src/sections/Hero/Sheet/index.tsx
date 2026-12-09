import type { ReactNode } from "react";
import { BRAND } from "@/config/site";
import styles from "./Sheet.module.css";

type Props = {
  children: ReactNode;
  /** The sheet's title in the title block. */
  title: string;
  /** The right cell of the title block (a scale, "3D"); without it the block has two cells. */
  mark?: string;
  /** The art fills the frame edge to edge, without padding; it gets a size container. */
  bleed?: boolean;
};

// One sheet of the hero album: a frame with the art centred in it and the title block
// (brand, title, mark) underneath. It fills its slide, so all slides are one size.
export function Sheet({ children, title, mark, bleed }: Props) {
  return (
    <figure className={styles.sheet}>
      <div className={bleed ? `${styles.art} ${styles.bleed}` : styles.art}>{children}</div>
      <figcaption className={styles.stamp}>
        <span className={styles.brand}>{BRAND}</span>
        <span>{title}</span>
        {mark && <span>{mark}</span>}
      </figcaption>
    </figure>
  );
}
