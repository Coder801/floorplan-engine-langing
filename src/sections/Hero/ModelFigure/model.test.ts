import { describe, expect, it } from "vitest";
import { segments } from "../plan";
import { type Box, buildModel, paintOrder, project, separate } from "./model";

const box = (x0: number, y0: number, x1: number, y1: number, z0 = 0, z1 = 10): Box => ({
  kind: "wall", x0, y0, x1, y1, z0, z1,
});

const disjoint = (a: Box, b: Box) =>
  a.x1 <= b.x0 || b.x1 <= a.x0 || a.y1 <= b.y0 || b.y1 <= a.y0 || a.z1 <= b.z0 || b.z1 <= a.z0;

describe("segments", () => {
  it("splits M/H/V paths", () => {
    expect(segments("M540 40H600V400H430")).toEqual([
      { x1: 540, y1: 40, x2: 600, y2: 40 },
      { x1: 600, y1: 40, x2: 600, y2: 400 },
      { x1: 600, y1: 400, x2: 430, y2: 400 },
    ]);
  });
});

describe("project", () => {
  it("puts the origin at the origin and raises z", () => {
    expect(project(0, 0, 0)).toEqual([0, 0]);
    expect(project(0, 0, 10)).toEqual([0, -10]);
    expect(project(10, 10, 0)).toEqual([0, 10]);
  });
});

describe("separate", () => {
  it("cuts a T-joint wall back to the face of the wall it meets", () => {
    const [h, v] = separate([box(0, 38, 100, 42), box(48, 40, 52, 80)]);
    expect(h).toEqual(box(0, 38, 100, 42));
    expect(v).toEqual(box(48, 42, 52, 80));
  });

  it("leaves the corner to the horizontal wall", () => {
    const [h, v] = separate([box(-4, -4, 104, 4), box(96, -4, 104, 104)]);
    expect(h).toEqual(box(-4, -4, 104, 4));
    expect(v).toEqual(box(96, 4, 104, 104));
  });
});

describe("paintOrder", () => {
  it("paints a wall in front (larger y) after the one behind it", () => {
    const back = box(0, 0, 100, 4);
    const front = box(0, 50, 100, 54);
    expect(paintOrder([front, back])).toEqual([back, front]);
  });

  it("paints a lower box first on the same footprint", () => {
    const low = box(0, 0, 10, 10, 0, 5);
    const high = box(0, 0, 10, 10, 5, 10);
    expect(paintOrder([high, low])).toEqual([low, high]);
  });
});

describe("buildModel", () => {
  const model = buildModel();

  it("has no intersecting boxes", () => {
    for (const a of model) for (const b of model) if (a !== b) expect(disjoint(a, b)).toBe(true);
  });

  it("never paints a box before one that hides behind it", () => {
    model.forEach((b, i) => {
      for (const later of model.slice(i + 1)) {
        const xs = later.x0 < b.x1 && b.x0 < later.x1;
        const ys = later.y0 < b.y1 && b.y0 < later.y1;
        // `later` behind `b` would mean b is painted too early
        expect((later.x1 <= b.x0 && ys) || (later.y1 <= b.y0 && xs)).toBe(false);
      }
    });
  });

  it("carries every socket and switch of the drawing", () => {
    expect(model.filter((b) => b.kind === "socket")).toHaveLength(8);
    expect(model.filter((b) => b.kind === "switch")).toHaveLength(3);
  });
});
