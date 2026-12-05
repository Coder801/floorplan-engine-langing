import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const css = readFileSync(new URL("./globals.css", import.meta.url), "utf8");

// The variables of one rule block. Values may span lines (the aurora gradient): a declaration
// ends at the semicolon.
function block(selector: string): Record<string, string> {
  const start = css.indexOf(`${selector} {`);
  if (start < 0) throw new Error(`no block ${selector}`);
  const body = css.slice(css.indexOf("{", start) + 1, css.indexOf("}", start));
  const vars: Record<string, string> = {};
  for (const m of body.matchAll(/(--[\w-]+):\s*([^;]+);/g)) vars[m[1]!] = m[2]!.replace(/\s+/g, " ").trim();
  return vars;
}

describe("globals.css", () => {
  it("forced dark and system dark are the same set", () => {
    expect(block(':root:not([data-theme="light"])')).toEqual(block(':root[data-theme="dark"]'));
  });

  it("dark redefines every colour of light", () => {
    const light = Object.keys(block(":root")).sort();
    expect(Object.keys(block(':root[data-theme="dark"]')).sort()).toEqual(light);
  });

  it("has no raw colours outside the token blocks", () => {
    // Everything after @theme is utilities and base styles: they must use var(--…).
    const rest = css.slice(css.indexOf("@theme inline"));
    expect(rest.match(/#[0-9a-f]{3,8}\b|rgba?\(\d/gi) ?? []).toEqual([]);
  });
});
