import { BRAND } from "@/config/site";
import { SPLASH_ID, SPLASH_SCRIPT } from "./splash";
import styles from "./Splash.module.css";

// The preloader, as the Shtroba viewer's splash: the mark over the whole screen while the page
// loads, the letters breathing and both corners drawn in clockwise as the page really loads;
// then the background fades and the mark flies onto the header's logo.
// The letters are paths, not text, so it shows before the fonts. The script beside it changes
// data-state before React hydrates, hence suppressHydrationWarning.
export function Splash() {
  return (
    <>
      <div id={SPLASH_ID} className={styles.splash} role="status" aria-busy="true" aria-label={BRAND} suppressHydrationWarning>
        <svg className={styles.mark} viewBox="-2 0 36 32" aria-hidden="true">
          {/* Each corner is drawn clockwise: top left goes up and right, bottom right down and left */}
          <path className={styles.corner} pathLength={1} d="M-.5 11V1.5H9" />
          <path className={styles.corner} pathLength={1} d="M32.5 21v9.5H23" />
          <g className={styles.letters}>
            <path
              transform="translate(-3.5 -4.5) scale(1.2)"
              d="M9.4 19.4q1.4 1.1 3.1 1.1 2 0 2-1.5 0-1.1-1.7-1.6l-1.2-.4q-3-.9-3-3.3 0-3.2 3.9-3.2 1.9 0 3.4.9l-.8 1.9q-1.3-.7-2.6-.7-1.6 0-1.6 1.1 0 .9 1.4 1.3l1.3.4q3.2 1 3.2 3.5 0 3.3-4.3 3.3-2.4 0-4.1-1.3z"
            />
            <path
              transform="translate(1.2 0)"
              d="M19.4 12.6h2.2v-2.4h2.4v2.4h2.6v2h-2.6v4.5q0 1.4 1.3 1.4.7 0 1.3-.3v2q-.8.3-1.9.3-3.1 0-3.1-3.2v-4.7h-2.2z"
            />
          </g>
        </svg>
      </div>
      <script dangerouslySetInnerHTML={{ __html: SPLASH_SCRIPT }} />
    </>
  );
}
