import type { Content } from "@/content";
import { DOORS, LIGHTS, SOCKETS, SWITCHES, WALLS_INNER, WALLS_OUTER, WINDOWS } from "../plan";
import styles from "./DesignSheet.module.css";

// An illustrative sheet of an interior design project: the furniture layout of the story's flat
// (../plan.ts) with floors, furniture, the designer's notes and electrical marks, the way a
// designer hands it over. Not a real project — real ones are private. Same viewBox as the
// drawing (PlanFigure), so the reading and the 3D model land right on it.

type Labels = { rooms: Content["figure"]; notes: Content["story"]["sheet"]["notes"]; caption: string };

export function DesignSheet({ rooms, notes, caption }: Labels) {
  return (
    <svg className={styles.svg} viewBox="0 0 640 440" role="img" aria-label={caption}>
      <defs>
        <pattern id="design-planks" width="48" height="12" patternUnits="userSpaceOnUse">
          <rect className={styles.wood} width="48" height="12" />
          <path className={styles.joint} d="M0 0.5H48M16 0V12" />
        </pattern>
        <pattern id="design-tiles" width="20" height="20" patternUnits="userSpaceOnUse">
          <rect className={styles.tile} width="20" height="20" />
          <path className={styles.joint} d="M0 0.5H20M0.5 0V20" />
        </pattern>
        <pattern id="design-small-tiles" width="10" height="20" patternUnits="userSpaceOnUse">
          <rect className={styles.tile} width="10" height="20" />
          <path className={styles.joint} d="M0 0.5H10M0.5 0V20" />
        </pattern>
      </defs>

      <g data-part="floors">
        <rect x="40" y="40" width="300" height="360" fill="url(#design-planks)" />
        <rect x="340" y="40" width="260" height="200" fill="url(#design-tiles)" />
        <rect x="340" y="240" width="140" height="160" fill="url(#design-planks)" />
        <rect x="480" y="240" width="120" height="160" fill="url(#design-small-tiles)" />
      </g>

      <g className={styles.furniture} data-part="furniture">
        {/* Living room: rug, sofa, coffee table, desk with chair, TV unit, plants */}
        <rect className={styles.rug} x="96" y="282" width="172" height="64" rx="2" />
        <rect className={styles.fabric} x="80" y="352" width="196" height="40" rx="6" />
        <path className={styles.seam} d="M92 360H264V384M144 360V384M208 360V384" />
        <rect className={styles.top} x="146" y="298" width="76" height="32" rx="3" />
        <rect className={styles.top} x="132" y="48" width="112" height="32" rx="2" />
        <circle className={styles.fabric} cx="188" cy="98" r="12" />
        <rect className={styles.top} x="318" y="120" width="16" height="116" />
        <circle className={styles.plant} cx="64" cy="374" r="13" />
        <circle className={styles.plant} cx="314" cy="64" r="11" />
        {/* Kitchen: counters, sink, hob, fridge, table with chairs */}
        <path className={styles.top} d="M344 44H540V74H374V140H344Z" />
        <rect className={styles.top} x="566" y="44" width="30" height="150" />
        <rect className={styles.sink} x="440" y="49" width="40" height="20" rx="5" />
        <g className={styles.hob}>
          <circle cx="354" cy="88" r="5" />
          <circle cx="364" cy="104" r="5" />
          <circle cx="354" cy="120" r="5" />
          <circle cx="364" cy="88" r="3" />
        </g>
        <rect className={styles.fridge} x="566" y="44" width="30" height="36" />
        <circle className={styles.top} cx="468" cy="168" r="26" />
        <g className={styles.fabric}>
          <rect x="460" y="128" width="16" height="10" rx="2" />
          <rect x="460" y="198" width="16" height="10" rx="2" />
          <rect x="428" y="160" width="10" height="16" rx="2" />
          <rect x="498" y="160" width="10" height="16" rx="2" />
        </g>
        {/* Hall: wardrobe and a mat at the door */}
        <rect className={styles.top} x="444" y="246" width="32" height="52" />
        <path className={styles.seam} d="M444 272H476" />
        <rect className={styles.rug} x="386" y="368" width="40" height="22" rx="2" />
        {/* Bathroom: bath, basin, toilet */}
        <rect className={styles.sink} x="554" y="248" width="42" height="104" rx="12" />
        <rect className={styles.sink} x="504" y="246" width="36" height="22" rx="7" />
        <rect className={styles.top} x="490" y="372" width="24" height="10" />
        <ellipse className={styles.sink} cx="502" cy="366" rx="9" ry="12" />
      </g>

      <g className={styles.walls}>
        {WALLS_OUTER.map((d) => (
          <path key={d} d={d} className={styles.outer} />
        ))}
        {WALLS_INNER.map((d) => (
          <path key={d} d={d} className={styles.inner} />
        ))}
      </g>
      <g className={styles.openings}>
        {WINDOWS.map(({ x, y, w, h }) => (
          <rect key={`${x}-${y}`} x={x} y={y} width={w} height={h} />
        ))}
        {DOORS.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>

      {/* The designer's electrical marks: small and quiet, the reading picks them out */}
      <g className={styles.marks} data-part="design-points">
        {SOCKETS.map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="3.5" />
        ))}
        {SWITCHES.map(([x, y]) => (
          <rect key={`${x}-${y}`} x={x - 3} y={y - 3} width="6" height="6" />
        ))}
        {LIGHTS.map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="5" className={styles.lamp} />
        ))}
      </g>

      <g className={styles.rooms}>
        <text x="190" y="236">{rooms.living}</text>
        <text x="190" y="252" className={styles.area}>{rooms.livingArea}</text>
        <text x="480" y="94">{rooms.kitchen}</text>
        <text x="480" y="107" className={styles.area}>{rooms.kitchenArea}</text>
        <text x="400" y="352">{rooms.hall}</text>
        <text x="512" y="290">{rooms.bath}</text>
      </g>

      {/* The designer's finish notes, under the room names */}
      <g className={styles.notes} data-part="design-notes">
        <text x="190" y="268">{notes.floor}</text>
        <text x="480" y="120">{notes.kitchen}</text>
        <text x="512" y="304">{notes.bath}</text>
      </g>
    </svg>
  );
}
