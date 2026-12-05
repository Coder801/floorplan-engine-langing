import { describe, expect, it } from "vitest";
import { DEFAULT_LOCALE, isLocale, negotiateLocale } from "./locales";

describe("negotiateLocale", () => {
  it("falls back to the default without a header", () => {
    expect(negotiateLocale(null)).toBe(DEFAULT_LOCALE);
    expect(negotiateLocale("")).toBe(DEFAULT_LOCALE);
  });

  it("matches a region tag by its language", () => {
    expect(negotiateLocale("ru-RU,ru;q=0.9")).toBe("ru");
    expect(negotiateLocale("uk-UA")).toBe("uk");
  });

  it("takes the highest quality, not the first listed", () => {
    expect(negotiateLocale("de;q=0.9,en;q=0.5,ru;q=0.8")).toBe("ru");
  });

  it("keeps header order between equal qualities", () => {
    expect(negotiateLocale("en,uk")).toBe("en");
  });

  it("skips languages we do not have and refused ones", () => {
    expect(negotiateLocale("de-DE,fr;q=0.8")).toBe(DEFAULT_LOCALE);
    expect(negotiateLocale("en;q=0,ru;q=0.1")).toBe("ru");
  });
});

describe("isLocale", () => {
  it("accepts only our codes", () => {
    expect(isLocale("en")).toBe(true);
    expect(isLocale("EN")).toBe(false);
    expect(isLocale("de")).toBe(false);
  });
});
