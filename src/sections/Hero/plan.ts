// The illustrative flat of the hero, drawn at 1 px = 15 mm. The drawing (PlanFigure) and the
// volume model (ModelFigure) are both built from these, so the slides show one flat. Not real data.

export const WALLS_OUTER = [
  "M40 40H120", "M260 40H420", "M540 40H600V400H430", "M380 400H40V300", "M40 160V40",
];
export const WALLS_INNER = ["M340 40V300", "M340 350V400", "M340 240H380", "M430 240H600", "M480 240V300", "M480 340V400"];
export const WINDOWS = [
  { x: 120, y: 36, w: 140, h: 8 },
  { x: 420, y: 36, w: 120, h: 8 },
  { x: 36, y: 160, w: 8, h: 140 },
];
export const DOORS = [
  "M340 300H290M290 300A50 50 0 0 0 340 350", // living
  "M380 240V190M380 190A50 50 0 0 1 430 240", // kitchen
  "M480 300H520M520 300A40 40 0 0 1 480 340", // bath
  "M430 400V350M430 350A50 50 0 0 0 380 400", // entrance
];
/** [x, y, rotation]: the socket symbol faces into the room. */
export const SOCKETS: [number, number, number][] = [
  [52, 340, 0], [200, 388, -90], [52, 100, 0], [300, 52, 90], [588, 110, 180], [588, 190, 180], [500, 228, -90], [588, 330, 180],
];
export const LIGHTS: [number, number][] = [[190, 200], [470, 140], [410, 320], [540, 320]];
export const SWITCHES: [number, number][] = [[328, 362], [442, 252], [468, 352]];
export const ROUTES = ["M372 270V200H199", "M361 262V140H461", "M374 290H410V311", "M419 320H531", "M361 290V362H332"];

export type Segment = { x1: number; y1: number; x2: number; y2: number };

/** Splits a wall path of M, H and V commands (absolute) into straight segments. */
export function segments(d: string): Segment[] {
  const out: Segment[] = [];
  let x = 0;
  let y = 0;
  for (const [, cmd, args] of d.matchAll(/([MHV])([^MHV]*)/g)) {
    const n = (args ?? "").trim().split(/[\s,]+/).map(Number);
    if (cmd === "M") {
      x = n[0] ?? x;
      y = n[1] ?? y;
    } else if (cmd === "H") {
      const nx = n[0] ?? x;
      out.push({ x1: x, y1: y, x2: nx, y2: y });
      x = nx;
    } else {
      const ny = n[0] ?? y;
      out.push({ x1: x, y1: y, x2: x, y2: ny });
      y = ny;
    }
  }
  return out;
}
