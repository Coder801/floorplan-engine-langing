import { describe, expect, it } from "vitest";
import { type Box, boxUnion, CEILING, fillSegments, parsePath, routeLine, runBox, toWorld, wallBoxes } from "./geometry";

describe("parsePath", () => {
  it("reads M, H and V into points", () => {
    expect(parsePath("M10 20H50V80H0")).toEqual([
      [10, 20],
      [50, 20],
      [50, 80],
      [0, 80],
    ]);
  });

  it("refuses commands the plan does not use", () => {
    expect(() => parsePath("M0 0L10 10")).toThrow(/only M, H and V/);
    expect(() => parsePath("M0 0M10 10")).toThrow(/one M only/);
  });
});

describe("toWorld", () => {
  it("puts the plan's centre at the origin, y up", () => {
    expect(toWorld([320, 220], 5)).toEqual([0, 5, 0]);
    expect(toWorld([0, 0], 0)).toEqual([-320, 0, -220]);
  });
});

describe("wallBoxes", () => {
  it("makes one box per run, longer by the thickness for square corners", () => {
    const [top, side] = wallBoxes("M320 220H420V320", 8, 100);
    expect(top).toEqual({ center: [50, 50, 0], size: [108, 100, 8] });
    expect(side).toEqual({ center: [100, 50, 50], size: [8, 100, 108] });
  });
});

describe("runBox", () => {
  it("spans the run between two heights", () => {
    expect(runBox([300, 220], [340, 220], 4, 140, 180)).toEqual({
      center: [0, 160, 0],
      size: [44, 40, 4],
    });
  });
});

describe("routeLine", () => {
  it("rises to the ceiling, runs along it and drops to the end", () => {
    expect(routeLine("M320 220H340", 100, 20)).toEqual([
      [0, 100, 0],
      [0, CEILING, 0],
      [20, CEILING, 0],
      [20, 20, 0],
    ]);
  });

  it("leaves out a drop to the ceiling itself", () => {
    expect(routeLine("M320 220H340", CEILING, CEILING)).toHaveLength(2);
  });
});

describe("fillSegments", () => {
  it("fills the segments one after another", () => {
    expect(fillSegments([10, 30], 0)).toEqual([0, 0]);
    expect(fillSegments([10, 30], 0.125)).toEqual([0.5, 0]);
    expect(fillSegments([10, 30], 0.5)).toEqual([1, 1 / 3]);
    expect(fillSegments([10, 30], 1)).toEqual([1, 1]);
  });

  it("clamps the share to 0–1", () => {
    expect(fillSegments([10], -1)).toEqual([0]);
    expect(fillSegments([10], 2)).toEqual([1]);
  });
});

describe("boxUnion", () => {
  const box = (min: [number, number, number], max: [number, number, number]): Box => ({
    center: [0, 1, 2].map((a) => (min[a]! + max[a]!) / 2) as [number, number, number],
    size: [0, 1, 2].map((a) => max[a]! - min[a]!) as [number, number, number],
  });
  // Triangles as [a, b, c] points
  const triangles = (positions: number[]) =>
    Array.from({ length: positions.length / 9 }, (_, t) =>
      [0, 1, 2].map((p) => positions.slice(t * 9 + p * 3, t * 9 + p * 3 + 3)),
    );
  const normal = ([a, b, c]: number[][]) => {
    const u = [0, 1, 2].map((i) => b![i]! - a![i]!);
    const v = [0, 1, 2].map((i) => c![i]! - a![i]!);
    return [u[1]! * v[2]! - u[2]! * v[1]!, u[2]! * v[0]! - u[0]! * v[2]!, u[0]! * v[1]! - u[1]! * v[0]!];
  };
  const area = (positions: number[]) =>
    triangles(positions).reduce((sum, t) => sum + Math.hypot(...normal(t)) / 2, 0);

  it("draws one box as its six faces", () => {
    const positions = boxUnion([box([0, 0, 0], [2, 3, 4])]);
    expect(positions).toHaveLength(6 * 2 * 9);
    expect(area(positions)).toBeCloseTo(2 * (2 * 3 + 3 * 4 + 2 * 4));
  });

  it("joins overlapping boxes into one body with no faces inside", () => {
    // An L of two walls that overlap at the corner, as the plan's square caps do
    const positions = boxUnion([box([0, 0, 0], [10, 1, 2]), box([8, 0, 0], [10, 1, 12])]);
    // The L: outline 10 + 12 + 2 + 10 + 8 + 2 = 44 long and 1 high; footprint 20 + 24 - 4 = 40, top and bottom
    expect(area(positions)).toBeCloseTo(44 * 1 + 2 * 40);
  });

  it("winds every face outwards", () => {
    const positions = boxUnion([box([0, 0, 0], [4, 4, 4])]);
    for (const t of triangles(positions)) {
      const centroid = [0, 1, 2].map((i) => (t[0]![i]! + t[1]![i]! + t[2]![i]!) / 3);
      const n = normal(t);
      const outwards = [0, 1, 2].reduce((dot, i) => dot + n[i]! * (centroid[i]! - 2), 0);
      expect(outwards).toBeGreaterThan(0);
    }
  });
});
