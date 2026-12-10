import { describe, expect, it, vi } from "vitest";
import { SPLASH_MAX_MS, SPLASH_SCRIPT } from "./splash";

// Runs the inline script against stand-ins for the document and the browser (tests run in Node)
function run({ seen = false, complete = false } = {}) {
  const el = { dataset: {} as Record<string, string>, attrs: {} as Record<string, string> };
  const splash = { dataset: el.dataset, setAttribute: (k: string, v: string) => (el.attrs[k] = v) };
  const store = new Map<string, string>(seen ? [["splash", "1"]] : []);
  let onLoad: (() => void) | undefined;
  new Function("document", "sessionStorage", "addEventListener", "setTimeout", SPLASH_SCRIPT)(
    { getElementById: () => splash, readyState: complete ? "complete" : "loading", fonts: { ready: Promise.resolve() } },
    { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => store.set(k, v) },
    (_: string, fn: () => void) => (onLoad = fn),
    setTimeout,
  );
  return { el, store, load: () => onLoad?.() };
}

describe("splash script", () => {
  it("is skipped at once when seen earlier in the session", () => {
    const { el } = run({ seen: true });
    expect(el.dataset.state).toBe("skip");
    expect(el.attrs["aria-busy"]).toBe("false");
  });

  it("waits for the page, then leaves, and marks the session", async () => {
    const { el, store, load } = run();
    expect(store.get("splash")).toBe("1");
    await Promise.resolve();
    expect(el.dataset.state).toBeUndefined();
    load();
    await new Promise((r) => setTimeout(r, 0));
    expect(el.dataset.state).toBe("out");
  });

  it("gives up waiting after SPLASH_MAX_MS", () => {
    vi.useFakeTimers();
    const { el } = run();
    vi.advanceTimersByTime(SPLASH_MAX_MS);
    expect(el.dataset.state).toBe("out");
    vi.useRealTimers();
  });
});
