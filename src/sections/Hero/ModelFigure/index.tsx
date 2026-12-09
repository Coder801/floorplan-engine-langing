import Image from "next/image";
import type { Content } from "@/content";
import { Sheet } from "../Sheet";
import { Callout } from "./Callout";
import styles from "./ModelFigure.module.css";
import model from "./model-3d.png";

// Callout anchors: the middle of a long straight run of each line on model-3d.png, in % of the
// picture (1245 × 908 px): lighting at 772 × 316, sockets at 542 × 534. Change them together
// with the screenshot.
const CALLOUTS = [
  { kind: "light", group: "QF1", x: 62, y: 34.8 },
  { kind: "socket", group: "QF3", x: 43.5, y: 58.8 },
] as const;

// The 3D slide: the hero flat as the Shtroba viewer shows it in 3D (a screenshot) filling the
// sheet edge to edge, with callouts on a lighting and a socket cable that drop in one by one.
export function ModelFigure({ labels }: { labels: Content["model"] }) {
  return (
    <Sheet title={labels.note} mark="3D" bleed>
      <div className={styles.frame}>
        <Image
          className={styles.image}
          src={model}
          alt={labels.caption}
          sizes="(min-width: 960px) 560px, 100vw"
        />
        {CALLOUTS.map((point, i) => (
          <Callout key={point.kind} {...labels.cables[point.kind]} {...point} order={i} />
        ))}
      </div>
    </Sheet>
  );
}
