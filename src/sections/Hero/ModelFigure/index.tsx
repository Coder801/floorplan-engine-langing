import type { Content } from "@/content";
import { FLOOR, buildModel, faces, project } from "./model";
import styles from "./ModelFigure.module.css";

// The 3D slide: the hero flat as an isometric volume model, built from the same plan as the
// drawing. Computed once at build time; the page ships plain SVG.
const MODEL = buildModel();

export function ModelFigure({ labels }: { labels: Content["model"] }) {
  return (
    <figure className={styles.figure}>
      <svg className={styles.svg} viewBox="-330 -50 840 570" role="img" aria-label={labels.caption}>
        <polygon className={styles.floor} points={FLOOR} />
        {MODEL.map((box) => {
          const key = `${box.kind}-${box.x0}-${box.y0}-${box.z0}`;
          if (box.kind === "socket" || box.kind === "switch") {
            const [cx, cy] = project((box.x0 + box.x1) / 2, (box.y0 + box.y1) / 2, box.z0);
            return <circle key={key} className={styles.point} cx={cx} cy={cy} r={4} />;
          }
          const f = faces(box);
          return (
            <g key={key} className={styles[box.kind]}>
              <polygon className={styles.south} points={f.south} />
              <polygon className={styles.east} points={f.east} />
              <polygon className={styles.top} points={f.top} />
            </g>
          );
        })}
      </svg>
      <figcaption className={styles.caption}>{labels.note}</figcaption>
    </figure>
  );
}
