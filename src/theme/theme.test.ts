import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const css = readFileSync(new URL("./tokens.css", import.meta.url), "utf8");

function block(selector: string): Record<string, string> {
  const start = css.indexOf(`${selector} {`);
  if (start < 0) throw new Error(`no block ${selector}`);
  const body = css.slice(css.indexOf("{", start) + 1, css.indexOf("}", start));
  const vars: Record<string, string> = {};
  for (const m of body.matchAll(/(--[\w-]+):\s*([^;]+);/g)) vars[m[1]!] = m[2]!.trim();
  return vars;
}

describe("tokens.css", () => {
  it("forced dark and system dark are the same set", () => {
    expect(block(':root:not([data-theme="light"])')).toEqual(block(':root[data-theme="dark"]'));
  });

  it("dark redefines every colour of light", () => {
    const light = Object.keys(block(":root")).sort();
    expect(Object.keys(block(':root[data-theme="dark"]')).sort()).toEqual(light);
  });
});

describe("theme choice", () => {
  it("cycles system → light → dark → system", async () => {
    const { nextTheme } = await import("./theme");
    expect(nextTheme("system")).toBe("light");
    expect(nextTheme("light")).toBe("dark");
    expect(nextTheme("dark")).toBe("system");
  });

  it("the head script forces only light or dark", async () => {
    const { THEME_SCRIPT } = await import("./theme");
    const run = (saved: string | null) => {
      const root = { dataset: {} as Record<string, string> };
      new Function("localStorage", "document", THEME_SCRIPT)(
        { getItem: () => saved },
        { documentElement: root },
      );
      return root.dataset.theme;
    };
    expect(run("dark")).toBe("dark");
    expect(run("light")).toBe("light");
    expect(run("blueprint")).toBeUndefined();
    expect(run(null)).toBeUndefined();
  });
});
