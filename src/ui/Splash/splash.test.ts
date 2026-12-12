import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { SPLASH_MAX_MS, SPLASH_MIN_MS, SPLASH_SCRIPT } from "./splash";

const FRAME = 16;

// Runs the inline script against stand-ins for the document and the browser (tests run in Node).
// Time is faked: frames run every FRAME ms of it.
function run({ seen = false, files = 4, fetched = 0 } = {}) {
  const style = new Map<string, string>();
  const el = {
    dataset: {} as Record<string, string>,
    attrs: {} as Record<string, string>,
    style: { setProperty: (k: string, v: string) => style.set(k, v) },
    setAttribute: (k: string, v: string) => (el.attrs[k] = v),
    querySelector: () => ({ getBoundingClientRect: () => ({ left: 100, top: 300, width: 99, height: 88 }) }),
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
    querySelector: () => ({ getBoundingClientRect: () => ({ left: 16, top: 18, width: 28, height: 28 }) }),
  };
  new Function(
    "document",
    "sessionStorage",
    "addEventListener",
    "setTimeout",
    "requestAnimationFrame",
    "performance",
    SPLASH_SCRIPT,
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

  it("gives up waiting after SPLASH_MAX_MS", async () => {
    const splash = run();
    await vi.advanceTimersByTimeAsync(SPLASH_MAX_MS + 40 * FRAME);
    expect(splash.el.dataset.state).toBe("out");
  });

  it("flies the mark onto the header's logo", async () => {
    const splash = run();
    await vi.advanceTimersByTimeAsync(SPLASH_MAX_MS + 40 * FRAME);
    // Mark middle (149.5, 344) to logo middle (30, 32), at 28 / 88 of its size
    expect(splash.style.get("--fly-x")).toBe("-119.5px");
    expect(splash.style.get("--fly-y")).toBe("-312px");
    expect(Number(splash.style.get("--fly-s"))).toBeCloseTo(28 / 88);
  });
});
