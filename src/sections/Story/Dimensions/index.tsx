import styles from "./Dimensions.module.css";

// The sheet's dimension lines, as on a construction drawing: extension lines from the walls,
// slash ticks, a chain of parts and the overall size, on the top and the left of the plan, at
// the plan's axes (../plan.ts). Lines only: the numbers were noise at this size. The left chain
// is cut by the window in the living-room wall.

const WALL_FACE = 36; // the outer walls' outer face, top and left
const TOP = { chain: [40, 340, 600], chainAt: 26, totalAt: 12 }; // the partition at x 340
const LEFT = { chain: [40, 160, 300, 400], chainAt: 28, totalAt: 14 }; // the window at y 160–300

const tick = (x: number, y: number) => `M${x - 4} ${y + 4}L${x + 4} ${y - 4}`;

export function Dimensions() {
  const top = TOP.chain;
  const left = LEFT.chain;
  const [x0, x1] = [top[0]!, top.at(-1)!];
  const [y0, y1] = [left[0]!, left.at(-1)!];
  // Extension lines run past the row they end on; the overall size's ends reach its row
  const extensions = [
    ...top.map((x) => `M${x} ${WALL_FACE - 2}V${(x === x0 || x === x1 ? TOP.totalAt : TOP.chainAt) - 4}`),
    ...left.map((y) => `M${WALL_FACE - 2} ${y}H${(y === y0 || y === y1 ? LEFT.totalAt : LEFT.chainAt) - 4}`),
  ];
  const lines = [
    `M${x0 - 6} ${TOP.chainAt}H${x1 + 6}`,
    `M${x0 - 6} ${TOP.totalAt}H${x1 + 6}`,
    `M${LEFT.chainAt} ${y0 - 6}V${y1 + 6}`,
    `M${LEFT.totalAt} ${y0 - 6}V${y1 + 6}`,
  ];
  const ticks = [
    ...top.map((x) => tick(x, TOP.chainAt)),
    tick(x0, TOP.totalAt),
    tick(x1, TOP.totalAt),
    ...left.map((y) => tick(LEFT.chainAt, y)),
    tick(LEFT.totalAt, y0),
    tick(LEFT.totalAt, y1),
  ];

  return (
    <svg className={styles.svg} viewBox="0 0 640 440" aria-hidden="true">
      {[...extensions, ...lines, ...ticks].map((d) => (
        <path key={d} d={d} pathLength={1} className={d.includes("L") ? styles.tick : undefined} />
      ))}
    </svg>
  );
}
