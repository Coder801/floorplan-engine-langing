// The colour scheme choice, as in the Shtroba viewer: "system" follows prefers-color-scheme,
// "light" and "dark" force one through data-theme on <html> (tokens.css). The choice is kept in
// localStorage under the same key as the viewer's.

export const THEMES = ["system", "light", "dark"] as const;
export type Theme = (typeof THEMES)[number];

export const THEME_KEY = "theme";

export function isForcedTheme(value: unknown): value is "light" | "dark" {
  return value === "light" || value === "dark";
}

/** The next choice of the header button: system → light → dark → system. */
export function nextTheme(theme: Theme): Theme {
  return THEMES[(THEMES.indexOf(theme) + 1) % THEMES.length]!;
}

/** Runs in <head> before the first paint, so a saved theme does not flash the other one. */
export const THEME_SCRIPT = `try{var t=localStorage.getItem(${JSON.stringify(THEME_KEY)});if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;
