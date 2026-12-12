// The splash's script (ui/Splash), inline right after the element so it runs before the first
// paint. Once per browser session: a later load hides the splash at once ("skip").
//
// Otherwise the mark's corners are drawn in as the page really loads (--progress, 0–1): the
// document parsed, the fonts, the page's files (images, scripts, styles) and the load event.
// The drawing never runs ahead of SPLASH_MIN_MS, so a fast load is still seen, and never waits
// past SPLASH_MAX_MS: then it finishes drawing at once. Drawn, the splash leaves ("out"): the
// background fades and the mark flies onto the header's logo (--fly-x, --fly-y, --fly-s).
// The element stays in the DOM, hidden: React owns it. Without script the CSS shows the mark
// whole and fades it on its own (Splash.module.css).

export const SPLASH_ID = "splash";
export const SPLASH_SESSION_KEY = "splash";
/** The shortest the corners take to draw: a fast load is not a flash */
export const SPLASH_MIN_MS = 600;
/** The longest a visitor waits for the page behind the splash */
export const SPLASH_MAX_MS = 1200;

/** How much of the load each step is worth; together 1 */
const WEIGHT = { dom: 0.15, fonts: 0.25, files: 0.6 };

// Self-contained: it is turned into the inline script's text, so it may use nothing from
// outside but its arguments and the browser's globals
function splash(id: string, key: string, minMs: number, maxMs: number, weight: typeof WEIGHT) {
  const el = document.getElementById(id);
  if (!el) return;
  try {
    if (sessionStorage.getItem(key)) {
      el.dataset.state = "skip";
      el.setAttribute("aria-busy", "false");
      return;
    }
    sessionStorage.setItem(key, "1");
  } catch {
    // Storage may be unavailable: then the splash shows on every load
  }

  const start = performance.now();
  let dom = document.readyState !== "loading";
  let fonts = false;
  let loaded = document.readyState === "complete";
  let late = false;
  let shown = 0;
  el.style.setProperty("--progress", "0");

  if (!dom) addEventListener("DOMContentLoaded", () => (dom = true), { once: true });
  if (!loaded) addEventListener("load", () => (loaded = true), { once: true });
  const ready = document.fonts ? document.fonts.ready : Promise.resolve();
  ready.then(
    () => (fonts = true),
    () => (fonts = true),
  );
  setTimeout(() => (late = true), maxMs);

  // The page's files: of those in the document so far, the share the browser has fetched
  const files = () => {
    if (loaded) return 1;
    const wanted = document.querySelectorAll("img[src], script[src], link[rel='stylesheet']").length;
    const fetched = performance.getEntriesByType ? performance.getEntriesByType("resource").length : 0;
    return wanted ? Math.min(0.9, (0.9 * fetched) / wanted) : 0;
  };

  const leave = () => {
    el.setAttribute("aria-busy", "false");
    // Onto the header's logo: the mark's middle to the logo's middle, at the logo's size
    const mark = el.querySelector("svg");
    const logo = document.querySelector("header svg");
    if (mark && logo) {
      const from = mark.getBoundingClientRect();
      const to = logo.getBoundingClientRect();
      if (from.height && to.height) {
        el.style.setProperty("--fly-x", `${to.left + to.width / 2 - (from.left + from.width / 2)}px`);
        el.style.setProperty("--fly-y", `${to.top + to.height / 2 - (from.top + from.height / 2)}px`);
        el.style.setProperty("--fly-s", String(to.height / from.height));
      }
    }
    el.dataset.state = "out";
  };

  const frame = () => {
    const target = late
      ? 1
      : (dom ? weight.dom : 0) + (fonts ? weight.fonts : 0) + weight.files * files();
    // Eased towards the target, never back, and never ahead of the shortest drawing time
    const pace = Math.min(1, (performance.now() - start) / minMs);
    shown = Math.min(pace, Math.max(shown, shown + (target - shown) * 0.2));
    if (target >= 1 && pace >= 1) shown = 1;
    el.style.setProperty("--progress", shown.toFixed(3));
    if (shown >= 1) leave();
    else requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}

export const SPLASH_SCRIPT = `(${splash.toString()})(${[SPLASH_ID, SPLASH_SESSION_KEY, SPLASH_MIN_MS, SPLASH_MAX_MS, WEIGHT]
  .map((value) => JSON.stringify(value))
  .join(",")})`;
