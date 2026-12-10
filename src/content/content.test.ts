import { describe, expect, it } from "vitest";
import { BRAND } from "@/config/site";
import { LOCALES } from "@/i18n/locales";
import { getContent } from "./index";

// Lists must line up across languages: the page lays out cards by index, and a language with a
// shorter list would quietly drop a feature or a plan.
const lengths = (locale: (typeof LOCALES)[number]) => {
  const c = getContent(locale);
  return {
    facts: c.hero.facts.length,
    estimate: c.estimate.sheets.map((sheet) => sheet.rows.length),
    chapters: c.story.chapters.length,
    questions: c.story.questions.length,
    deliverables: c.deliverables.items.map((item) => item.icon),
    audiences: c.audiences.items.map((item) => [item.kind, item.points.length, item.cta === null]),
    plans: c.pricing.plans.map((plan) => [plan.points.length, plan.timing === null, plan.cta === null]),
    principles: c.principles.items.length,
    faq: c.faq.items.length,
  };
};

describe("content", () => {
  it.each(LOCALES)("%s has the same list shape as uk", (locale) => {
    expect(lengths(locale)).toEqual(lengths("uk"));
  });

  it.each(LOCALES)("%s has no empty strings", (locale) => {
    const empty: string[] = [];
    const walk = (value: unknown, path: string) => {
      if (typeof value === "string") {
        if (!value.trim()) empty.push(path);
      } else if (value && typeof value === "object") {
        for (const [key, child] of Object.entries(value)) walk(child, `${path}.${key}`);
      }
    };
    walk(getContent(locale), locale);
    expect(empty).toEqual([]);
  });

  it.each(LOCALES)("%s does not spell the brand in Cyrillic", (locale) => {
    const text = JSON.stringify(getContent(locale));
    expect(text).not.toMatch(/Штроб/);
    // The brand comes from BRAND in the layout, not from the dictionaries.
    expect(text).not.toContain(BRAND);
  });
});
