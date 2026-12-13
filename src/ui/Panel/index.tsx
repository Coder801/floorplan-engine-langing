import type { ReactNode } from "react";
import { Icon } from "@/ui/Icon";
import styles from "./Panel.module.css";

export { PanelGuard } from "./PanelGuard";

/** The id of the panel that holds a section: buttons open it with popovertarget. */
export const panelId = (section: string) => `${section}-panel`;

type Props = {
  /** The section's anchor; the panel's id is panelId(section). */
  section: string;
  /** The panel's name, as on the button that opens it: for screen readers only, the section's
   *  own eyebrow names it on screen. */
  label: string;
  /** The close button's name. */
  close: string;
  children: ReactNode;
};

/** A section over the page: a sheet that slides up from the bottom while the page stays where
 *  it was. A native popover, so it needs no script: a button with popovertarget opens it,
 *  Escape, a click outside or the close button closes it, and opening another one closes it. */
export function Panel({ section, label, close, children }: Props) {
  const id = panelId(section);
  return (
    <div id={id} popover="auto" role="dialog" aria-label={label} className={styles.panel}>
      <div className={styles.bar}>
        {/* A bare cross: its name is for screen readers and the tooltip */}
        <button
          type="button"
          popoverTarget={id}
          popoverTargetAction="hide"
          className={styles.close}
          aria-label={close}
          title={close}
        >
          <Icon name="close" size={24} />
        </button>
      </div>
      <div className={styles.body}>{children}</div>
    </div>
  );
}
