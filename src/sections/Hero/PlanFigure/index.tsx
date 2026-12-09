import type { Content } from "@/content";
import { DOORS, LIGHTS, ROUTES, SOCKETS, SWITCHES, WALLS_INNER, WALLS_OUTER, WINDOWS } from "../plan";
import styles from "./PlanFigure.module.css";

// An illustrative electrical drawing of the hero flat (../plan.ts), the way the Shtroba viewer
// shows it — walls, doors, windows, points, lights, the panel and wiring routes. The hero lays
// it on a sheet.

export function PlanFigure({ labels }: { labels: Content["figure"] }) {
  return (
    <svg className={styles.svg} viewBox="0 0 640 440" role="img" aria-label={labels.caption}>
      {/* Dimensions: 1 px = 15 mm */}
      <g className={styles.dims}>
        <path d="M40 18H340M340 18H600M40 12V24M340 12V24M600 12V24M18 40V400M12 40H24M12 400H24" />
        <text x="190" y="12">4 500</text>
        <text x="470" y="12">3 900</text>
        <text x="10" y="220" transform="rotate(-90 10 220)">5 400</text>
      </g>

      {/* The routes are drawn in through a mask: solid copies of them that draw themselves */}
      <defs>
        <mask id="plan-routes" maskUnits="userSpaceOnUse" x="0" y="0" width="640" height="440">
          <g className={styles.routeMask}>
            {ROUTES.map((d) => (
              <path key={d} d={d} pathLength={1} />
            ))}
          </g>
        </mask>
      </defs>
      <g className={styles.routes} mask="url(#plan-routes)">
        {ROUTES.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>

      <g className={styles.windows}>
        {WINDOWS.map(({ x, y, w, h }) => (
          <g key={`${x}-${y}`}>
            <rect x={x} y={y} width={w} height={h} />
            {w > h ? <path d={`M${x} ${y + h / 2}H${x + w}`} /> : <path d={`M${x + w / 2} ${y}V${y + h}`} />}
          </g>
        ))}
      </g>
      <g className={styles.wallsOuter}>
        {WALLS_OUTER.map((d) => (
          <path key={d} d={d} pathLength={1} />
        ))}
      </g>
      <g className={styles.wallsInner}>
        {WALLS_INNER.map((d) => (
          <path key={d} d={d} pathLength={1} />
        ))}
      </g>
      <g className={styles.doors}>
        {DOORS.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>

      <g className={styles.rooms}>
        <text x="190" y="290">{labels.living}</text>
        <text x="190" y="306" className={styles.area}>{labels.livingArea}</text>
        <text x="470" y="200">{labels.kitchen}</text>
        <text x="470" y="216" className={styles.area}>{labels.kitchenArea}</text>
        <text x="410" y="372">{labels.hall}</text>
        <text x="540" y="372">{labels.bath}</text>
      </g>

      <g className={styles.points}>
        {SOCKETS.map(([x, y, angle]) => (
          <g key={`${x}-${y}`} transform={`translate(${x} ${y}) rotate(${angle})`}>
            <path d="M-6 -7A7 7 0 0 1 -6 7M-6 -7V7M1 0H6" />
          </g>
        ))}
        {SWITCHES.map(([x, y]) => (
          <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
            <circle r="4" />
            <path d="M3 -3L9 -9" />
          </g>
        ))}
      </g>
      <g className={styles.lights}>
        {LIGHTS.map(([x, y]) => (
          <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
            <circle r="9" />
            <path d="M-6.4 -6.4L6.4 6.4M6.4 -6.4L-6.4 6.4" />
          </g>
        ))}
      </g>

      <g className={styles.panel}>
        <rect x="350" y="258" width="24" height="36" />
        <text x="382" y="276">{labels.panel}</text>
      </g>
    </svg>
  );
}
