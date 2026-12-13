import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { SPLASH_MAX_MS, SPLASH_MIN_MS, splashScript } from "./splash";

const FRAME = 16;

// Runs the inline script against stand-ins for the document and the browser (tests run in Node).
// Time is faked: frames run every FRAME ms of it.
function run({ seen = false, files = 4, fetched = 0, once = true } = {}) {
  const style = new Map<string, string>();
  const el = {
    dataset: {} as Record<string, string>,
    attrs: {} as Record<string, string>,
    style: { setProperty: (k: string, v: string) => style.set(k, v) },
    setAttribute: (k: string, v: string) => (el.attrs[k] = v),
  };
  const page = { fetched };
  const store = new Map<string, string>(seen ? [["splash", "1"]] : []);
  const listeners = new Map<string, () => void>();
  let readyFonts: () => void = () => {};
  const doc = {
    readyState: "loading",
    getElementById: () => el,
    fonts: { ready: new Promise<void>((resolve) => (readyFonts = resolve)) },
    querySelectorAll: () => ({ length: files }),
  };
  new Function(
    "document",
    "sessionStorage",
    "addEventListener",
    "setTimeout",
    "requestAnimationFrame",
    "performance",
    splashScript(once),
  )(
    doc,
    { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => store.set(k, v) },
    (type: string, fn: () => void) => listeners.set(type, fn),
    setTimeout,
    (fn: () => void) => setTimeout(fn, FRAME),
    { now: () => Date.now(), getEntriesByType: () => ({ length: page.fetched }) },
  );
  const progress = () => Number(style.get("--progress"));
  return {
    el,
    store,
    style,
    page,
    progress,
    dom: () => listeners.get("DOMContentLoaded")?.(),
    fonts: () => readyFonts(),
    load: () => listeners.get("load")?.(),
  };
}

describe("splash script", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it("is skipped at once when seen earlier in the session", () => {
    const { el } = run({ seen: true });
    expect(el.dataset.state).toBe("skip");
    expect(el.attrs["aria-busy"]).toBe("false");
  });

  it("draws the corners as the page loads, then leaves, and marks the session", async () => {
    const splash = run();
    expect(splash.store.get("splash")).toBe("1");
    expect(splash.progress()).toBe(0);

    splash.dom();
    splash.fonts();
    await vi.advanceTimersByTimeAsync(SPLASH_MIN_MS);
    const partway = splash.progress();
    expect(partway).toBeGreaterThan(0);
    expect(partway).toBeLessThan(1);
    expect(splash.el.dataset.state).toBeUndefined();

    splash.page.fetched = 2;
    await vi.advanceTimersByTimeAsync(10 * FRAME);
    expect(splash.progress()).toBeGreaterThan(partway);

    splash.load();
    await vi.advanceTimersByTimeAsync(40 * FRAME);
    expect(splash.progress()).toBe(1);
    expect(splash.el.dataset.state).toBe("out");
    expect(splash.el.attrs["aria-busy"]).toBe("false");
  });

  it("never draws ahead of SPLASH_MIN_MS, however fast the page", async () => {
    const splash = run();
    splash.dom();
    splash.fonts();
    splash.load();
    await vi.advanceTimersByTimeAsync(SPLASH_MIN_MS / 2);
    expect(splash.progress()).toBeLessThanOrEqual(0.5 + 0.05);
    expect(splash.el.dataset.state).toBeUndefined();
  });

  // Under `next dev` (SPLASH_ONCE false) it shows on every load and leaves the session alone
  it("shows again in the same session when not once, without touching storage", async () => {
    const splash = run({ seen: true, once: false });
    expect(splash.el.dataset.state).toBeUndefined();
    expect(splash.progress()).toBe(0);
    splash.dom();
    splash.fonts();
    splash.load();
    await vi.advanceTimersByTimeAsync(SPLASH_MIN_MS + 40 * FRAME);
    expect(splash.el.dataset.state).toBe("out");
    expect([...splash.store]).toEqual([["splash", "1"]]);
  });

  it("does not mark the session when not once", () => {
    const splash = run({ once: false });
    expect(splash.store.size).toBe(0);
  });

  it("gives up waiting after SPLASH_MAX_MS", async () => {
    const splash = run();
    await vi.advanceTimersByTimeAsync(SPLASH_MAX_MS + 40 * FRAME);
    expect(splash.el.dataset.state).toBe("out");
  });
});
