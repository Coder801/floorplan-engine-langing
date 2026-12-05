// Languages of the landing. A new language: add it here and add src/content/<code>.ts —
// the Content type makes the compiler list every missing string.

export const LOCALES = ["uk", "ru", "en"] as const;
export type Locale = (typeof LOCALES)[number];

// The drawings and the viewer start in Ukrainian, so does the landing when the browser
// asks for none of ours (decision 2026-11-13).
export const DEFAULT_LOCALE: Locale = "uk";

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

/**
 * The best of our locales for an Accept-Language header: by quality, then by order;
 * "uk-UA" matches "uk". Nothing matched — DEFAULT_LOCALE.
 */
export function negotiateLocale(header: string | null | undefined): Locale {
  if (!header) return DEFAULT_LOCALE;
  const ranked = header
    .split(",")
    .map((part, index) => {
      const [tag = "", ...params] = part.trim().split(";");
      const q = params.map((p) => p.trim()).find((p) => p.startsWith("q="));
      const quality = q === undefined ? 1 : Number(q.slice(2));
      return { base: tag.toLowerCase().split("-")[0] ?? "", quality, index };
    })
    .filter((item) => item.base && Number.isFinite(item.quality) && item.quality > 0)
    .sort((a, b) => b.quality - a.quality || a.index - b.index);
  return ranked.map((item) => item.base).find(isLocale) ?? DEFAULT_LOCALE;
}
