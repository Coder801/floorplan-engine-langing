import type { CSSProperties } from "react";
import type { Content } from "@/content";
import { Icon } from "@/ui/Icon";
import { DOOR_GAPS, LIGHTS, SOCKETS, SWITCHES, WALLS_INNER, WALLS_OUTER, WINDOWS } from "../plan";
import styles from "./ReadingLayer.module.css";

// What the reading takes out of the design sheet, laid over it: a scan line passes and the walls
// and openings light up behind it, then the electrical points light up in the accent, a few of them get tags, and the
// checks against the source come after. The story's timeline drives every part (data-part); without
// script the layer stays hidden.

// The tags, in plan units (../plan.ts), hung just inside the sheet so they never leave it: at the
// living room's top wall (under its window, not over it), by the side window and by a kitchen socket
const TAGS = [
  { key: "wall", x: 190, y: 76, check: true },
  { key: "window", x: 104, y: 236, check: true },
  { key: "socket", x: 536, y: 196, check: false },
] as const;

const at = (x: number, y: number) =>
  ({
    left: `${(x / 640) * 100}%`,
    top: `${(y / 440) * 100}%`,
  }) as CSSProperties;

export function ReadingLayer({ labels }: { labels: Content["story"]["reading"] }) {
  return (
    <div className={styles.layer} data-part="reading">
      <svg className={styles.svg} viewBox="0 0 640 440" aria-hidden="true">
        <defs>
          <linearGradient id="reading-scan" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" className={styles.scanFade} />
            <stop offset="1" className={styles.scanGlow} />
          </linearGradient>
          {/* What the scan line has passed: the walls and openings show only above it */}
          <clipPath id="reading-passed">
            <rect data-part="scan-passed" x="0" y="0" width="640" height="0" />
          </clipPath>
        </defs>
        <g clipPath="url(#reading-passed)">
          <g className={styles.walls} data-part="read-walls">
            {[...WALLS_OUTER, ...WALLS_INNER].map((d) => (
              <path key={d} d={d} pathLength={1} />
            ))}
          </g>
          <g className={styles.openings} data-part="read-openings">
            {WINDOWS.map(({ x, y, w, h }) => (
              <rect key={`${x}-${y}`} x={x - 2} y={y - 2} width={w + 4} height={h + 4} />
            ))}
            {DOOR_GAPS.map(([x1, y1, x2, y2, t]) => (
              <rect
                key={`${x1}-${y1}`}
                x={Math.min(x1, x2) - t / 2 - 2}
                y={Math.min(y1, y2) - t / 2 - 2}
                width={Math.abs(x2 - x1) + t + 4}
                height={Math.abs(y2 - y1) + t + 4}
              />
            ))}
          </g>
        </g>
        <g className={styles.points}>
          {[...SOCKETS, ...SWITCHES, ...LIGHTS].map(([x, y]) => (
            <rect key={`${x}-${y}`} data-part="read-point" x={x - 8} y={y - 8} width="16" height="16" />
          ))}
        </g>
        <g data-part="scan">
          <rect className={styles.scanBand} x="0" y="-64" width="640" height="64" fill="url(#reading-scan)" />
          <rect className={styles.scanLine} x="0" y="-2" width="640" height="2" />
        </g>
      </svg>

      {TAGS.map(({ key, x, y, check }) => (
        <span key={key} className={styles.tag} style={at(x, y)} data-part="read-tag">
          {labels[key]}
          {check && (
            <span className={styles.check} data-part="read-check">
              <Icon name="check" size={12} />
            </span>
          )}
        </span>
      ))}

      <span className={styles.stamp} data-part="read-stamp">
        <Icon name="check" size={14} />
        {labels.checked}
      </span>
    </div>
  );
}
