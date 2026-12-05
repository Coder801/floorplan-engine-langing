// The volume model of the hero flat: the plan walls, windows and electrical points extruded
// into axis-aligned boxes and drawn in isometric projection. Pure geometry, no React.

import { SOCKETS, SWITCHES, WALLS_INNER, WALLS_OUTER, WINDOWS, segments } from "../plan";

export type Kind = "wall" | "sill" | "glass" | "lintel" | "socket" | "switch";
export type Box = { kind: Kind; x0: number; y0: number; x1: number; y1: number; z0: number; z1: number };

/** Wall height in plan units (1 px = 15 mm, so about 1 m): a cut-away model, low enough to
 *  see the points inside the rooms. */
export const HEIGHT = 70;
const SILL = 24;
const LINTEL = 58;

const COS = Math.cos(Math.PI / 6);
const SIN = 0.5;

/** Isometric projection: x to the lower right, y to the lower left, z up. */
export function project(x: number, y: number, z: number): [number, number] {
  return [round((x - y) * COS), round((x + y) * SIN - z)];
}

const round = (n: number) => Math.round(n * 10) / 10;

const overlaps = (a0: number, a1: number, b0: number, b1: number) => a0 < b1 && b0 < a1;

function intersects(a: Box, b: Box) {
  return overlaps(a.x0, a.x1, b.x0, b.x1) && overlaps(a.y0, a.y1, b.y0, b.y1) && overlaps(a.z0, a.z1, b.z0, b.z1);
}

/**
 * Walls are drawn as thick segments extended by half their thickness, so they meet at corners
 * and T-joints by overlapping. Painter's order needs disjoint boxes: the wall whose end sits
 * inside another box is cut back to that box's face. Windows are never cut; between two walls
 * whose ends both sit inside each other, the vertical one is cut.
 */
export function separate(boxes: Box[]): Box[] {
  const out = boxes.map((b) => ({ ...b }));
  for (let pass = 0; pass < 4; pass++) {
    let changed = false;
    for (const a of out) {
      if (a.kind !== "wall") continue;
      for (const b of out) {
        if (a === b || !intersects(a, b)) continue;
        // A corner: both walls end inside each other, the horizontal one keeps it
        if (b.kind === "wall" && endInside(b, a) && horizontal(a) && !horizontal(b)) continue;
        if (!endInside(a, b)) continue;
        if (horizontal(a)) {
          if (a.x0 >= b.x0 && a.x0 < b.x1) a.x0 = b.x1;
          else a.x1 = b.x0;
        } else if (a.y0 >= b.y0 && a.y0 < b.y1) a.y0 = b.y1;
        else a.y1 = b.y0;
        changed = true;
      }
    }
    if (!changed) break;
  }
  return out.filter((b) => b.x1 > b.x0 && b.y1 > b.y0);
}

const horizontal = (b: Box) => b.x1 - b.x0 >= b.y1 - b.y0;

/** One end of `a` (along its length) lies within `b`. */
function endInside(a: Box, b: Box) {
  const [lo, hi, b0, b1] = horizontal(a) ? [a.x0, a.x1, b.x0, b.x1] : [a.y0, a.y1, b.y0, b.y1];
  return (lo >= b0 && lo < b1) || (hi > b0 && hi <= b1);
}

/** True when `a` must be painted before `b`: the viewer looks from +x, +y and +z. */
function behind(a: Box, b: Box) {
  const xs = overlaps(a.x0, a.x1, b.x0, b.x1);
  const ys = overlaps(a.y0, a.y1, b.y0, b.y1);
  if (xs && ys) return a.z1 <= b.z0;
  return (a.x1 <= b.x0 && ys) || (a.y1 <= b.y0 && xs);
}

/** Painter's order for disjoint boxes: a topological sort of "is behind". */
export function paintOrder(boxes: Box[]): Box[] {
  const done = new Set<Box>();
  const visiting = new Set<Box>();
  const out: Box[] = [];
  const visit = (b: Box) => {
    if (done.has(b) || visiting.has(b)) return;
    visiting.add(b);
    for (const other of boxes) if (other !== b && behind(other, b)) visit(other);
    visiting.delete(b);
    done.add(b);
    out.push(b);
  };
  for (const b of boxes) visit(b);
  return out;
}

function wallBoxes(paths: string[], t: number): Box[] {
  return paths.flatMap(segments).map(({ x1, y1, x2, y2 }) => ({
    kind: "wall" as const,
    x0: Math.min(x1, x2) - t / 2,
    x1: Math.max(x1, x2) + t / 2,
    y0: Math.min(y1, y2) - t / 2,
    y1: Math.max(y1, y2) + t / 2,
    z0: 0,
    z1: HEIGHT,
  }));
}

const point = (kind: Kind, x: number, y: number, z: number): Box => ({
  kind, x0: x - 3, x1: x + 3, y0: y - 3, y1: y + 3, z0: z, z1: z + 1,
});

/** Every box of the model, disjoint and in painter's order. */
export function buildModel(): Box[] {
  const windows = WINDOWS.flatMap(({ x, y, w, h }): Box[] => {
    const base = { x0: x, x1: x + w, y0: y, y1: y + h };
    return [
      { kind: "sill", ...base, z0: 0, z1: SILL },
      { kind: "glass", ...base, z0: SILL, z1: LINTEL },
      { kind: "lintel", ...base, z0: LINTEL, z1: HEIGHT },
    ];
  });
  const walls = separate([...windows, ...wallBoxes(WALLS_OUTER, 8), ...wallBoxes(WALLS_INNER, 4)]);
  const points = [
    ...SOCKETS.map(([x, y]) => point("socket", x, y, 14)),
    ...SWITCHES.map(([x, y]) => point("switch", x, y, 44)),
  ];
  return paintOrder([...walls, ...points]);
}

/** The visible faces of a box as SVG polygon points: top, south (+y) and east (+x). */
export function faces(b: Box) {
  const pts = (corners: [number, number, number][]) => corners.map((c) => project(...c).join(",")).join(" ");
  return {
    top: pts([[b.x0, b.y0, b.z1], [b.x1, b.y0, b.z1], [b.x1, b.y1, b.z1], [b.x0, b.y1, b.z1]]),
    south: pts([[b.x0, b.y1, b.z0], [b.x1, b.y1, b.z0], [b.x1, b.y1, b.z1], [b.x0, b.y1, b.z1]]),
    east: pts([[b.x1, b.y0, b.z0], [b.x1, b.y1, b.z0], [b.x1, b.y1, b.z1], [b.x1, b.y0, b.z1]]),
  };
}

/** The floor under the outer walls. */
export const FLOOR = ([[40, 40], [600, 40], [600, 400], [40, 400]] as const)
  .map(([x, y]) => project(x, y, 0).join(","))
  .join(" ");
