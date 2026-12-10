// Pure geometry of the 3D model, from the plan (../plan.ts): plan units (1 = 15 mm), the plan's
// x to the right and y down; the world is y up with the plan's centre at the origin.

export type Vec2 = [number, number];
export type Vec3 = [number, number, number];
/** An axis-aligned box: centre and size, in world units. */
export type Box = { center: Vec3; size: Vec3 };

/** The plan's viewBox (PlanFigure, DesignSheet): the 3D top view frames exactly this. */
export const PLAN_W = 640;
export const PLAN_H = 440;

/** Heights in plan units: walls 2.7 m, the ceiling runs just under them. */
export const WALL_H = 180;
export const CEILING = 174;
export const SOCKET_H = 20; // 0.3 m
export const SWITCH_H = 60; // 0.9 m
export const PANEL_H = 110; // the panel's middle, 1.65 m

/** A point of the plan at a height, in the world. */
export function toWorld([x, y]: Vec2, height: number): Vec3 {
  return [x - PLAN_W / 2, height, y - PLAN_H / 2];
}

/** The points of a path made of one M and then H and V only (the plan's walls and routes). */
export function parsePath(d: string): Vec2[] {
  const tokens = d.match(/[MHV]|-?\d+(?:\.\d+)?/g) ?? [];
  const points: Vec2[] = [];
  let x = 0;
  let y = 0;
  for (let i = 0; i < tokens.length; i++) {
    const command = tokens[i];
    const read = () => {
      const value = Number(tokens[++i]);
      if (Number.isNaN(value)) throw new Error(`path "${d}": a number expected after ${command}`);
      return value;
    };
    if (command === "M") {
      if (points.length) throw new Error(`path "${d}": one M only`);
      x = read();
      y = read();
    } else if (command === "H") {
      x = read();
    } else if (command === "V") {
      y = read();
    } else {
      throw new Error(`path "${d}": only M, H and V, got ${command}`);
    }
    points.push([x, y]);
  }
  return points;
}

/** Boxes of a wall drawn as a path with square caps: each run is longer by the thickness, so
 *  the corners close as they do on the drawing. The boxes stand on the floor. */
export function wallBoxes(d: string, thickness: number, height = WALL_H): Box[] {
  const points = parsePath(d);
  const boxes: Box[] = [];
  for (let i = 1; i < points.length; i++) {
    boxes.push(runBox(points[i - 1]!, points[i]!, thickness, 0, height));
  }
  return boxes;
}

/** A box along a straight run of the plan from `bottom` to `top`, as thick as the wall. */
export function runBox(a: Vec2, b: Vec2, thickness: number, bottom: number, top: number): Box {
  const [cx, , cz] = toWorld([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], 0);
  const dx = Math.abs(b[0] - a[0]);
  const dy = Math.abs(b[1] - a[1]);
  return {
    center: [cx, (bottom + top) / 2, cz],
    size: [dx ? dx + thickness : thickness, top - bottom, dy ? dy + thickness : thickness],
  };
}

/** A wiring route in the world: up from where it starts to the ceiling, along the ceiling, and
 *  down to where it ends. A drop to the ceiling's own height is left out. */
export function routeLine(d: string, startHeight: number, endHeight: number): Vec3[] {
  const points = parsePath(d);
  const first = points[0];
  const last = points[points.length - 1];
  if (!first || !last) return [];
  const line: Vec3[] = [];
  if (startHeight !== CEILING) line.push(toWorld(first, startHeight));
  for (const point of points) line.push(toWorld(point, CEILING));
  if (endHeight !== CEILING) line.push(toWorld(last, endHeight));
  return line;
}

export function distance(a: Vec3, b: Vec3): number {
  return Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
}

/** How much of each segment is drawn when a share `t` (0–1) of the whole line is: the
 *  segments fill one after another. */
export function fillSegments(lengths: number[], t: number): number[] {
  const total = lengths.reduce((sum, length) => sum + length, 0);
  let left = Math.min(Math.max(t, 0), 1) * total;
  return lengths.map((length) => {
    if (length <= 0) return left > 0 ? 1 : 0;
    const share = Math.min(left / length, 1);
    left = Math.max(left - length, 0);
    return Math.max(share, 0);
  });
}

/** The surface of the union of axis-aligned boxes, as triangles (x, y, z per vertex, three
 *  vertices a triangle, wound counter-clockwise seen from outside). Space is cut into cells at
 *  every box face; a cell is solid when a box covers it, and a face is drawn between a solid
 *  cell and an empty one. So walls that meet make one body: no faces inside it, and the edges
 *  between two cells of one plane can be dropped as flat (EdgesGeometry does). */
export function boxUnion(boxes: Box[]): number[] {
  const bounds = boxes.map(({ center, size }) =>
    center.map((c, axis) => [c - size[axis]! / 2, c + size[axis]! / 2] as const),
  );
  const round = (value: number) => Math.round(value * 1e6) / 1e6;
  const cuts = [0, 1, 2].map((axis) =>
    [...new Set(bounds.flatMap((box) => box[axis]!.map(round)))].sort((a, b) => a - b),
  );
  const counts = cuts.map((axis) => Math.max(axis.length - 1, 0)) as Vec3;
  const solid = new Uint8Array(counts[0] * counts[1] * counts[2]);
  const at = (i: number, j: number, k: number) => (i * counts[1] + j) * counts[2] + k;
  const middle = (axis: number, index: number) => (cuts[axis]![index]! + cuts[axis]![index + 1]!) / 2;

  for (let i = 0; i < counts[0]; i++) {
    for (let j = 0; j < counts[1]; j++) {
      for (let k = 0; k < counts[2]; k++) {
        const point = [middle(0, i), middle(1, j), middle(2, k)];
        solid[at(i, j, k)] = bounds.some((box) => box.every(([lo, hi], axis) => point[axis]! > lo && point[axis]! < hi))
          ? 1
          : 0;
      }
    }
  }

  const isSolid = (cell: number[]) =>
    cell.every((index, axis) => index >= 0 && index < counts[axis]!) && solid[at(cell[0]!, cell[1]!, cell[2]!)] === 1;
  const triangles: number[] = [];
  for (let i = 0; i < counts[0]; i++) {
    for (let j = 0; j < counts[1]; j++) {
      for (let k = 0; k < counts[2]; k++) {
        const cell = [i, j, k];
        if (!isSolid(cell)) continue;
        for (let axis = 0; axis < 3; axis++) {
          for (const side of [-1, 1]) {
            const next = [...cell];
            next[axis] = cell[axis]! + side;
            if (isSolid(next)) continue;
            // The face's plane and its two other axes, u × v = the axis, so u then v is
            // counter-clockwise seen from the + side
            const u = (axis + 1) % 3;
            const v = (axis + 2) % 3;
            const plane = cuts[axis]![cell[axis]! + (side > 0 ? 1 : 0)]!;
            const [u0, u1] = [cuts[u]![cell[u]!]!, cuts[u]![cell[u]! + 1]!];
            const [v0, v1] = [cuts[v]![cell[v]!]!, cuts[v]![cell[v]! + 1]!];
            const corner = (cu: number, cv: number) => {
              const point = [0, 0, 0];
              point[axis] = plane;
              point[u] = cu;
              point[v] = cv;
              return point;
            };
            const quad = [corner(u0, v0), corner(u1, v0), corner(u1, v1), corner(u0, v1)];
            const order = side > 0 ? [0, 1, 2, 0, 2, 3] : [0, 2, 1, 0, 3, 2];
            for (const index of order) triangles.push(...quad[index]!);
          }
        }
      }
    }
  }
  return triangles;
}
