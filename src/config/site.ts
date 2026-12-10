// Settings that do not depend on the language.

/** The product name: a brand, Latin on every language, never in the dictionaries. */
export const BRAND = "Shtroba";

/** The Shtroba app: sign-in and upload buttons lead there. Not set — to the closing call to action. */
export const APP_URL = process.env.NEXT_PUBLIC_APP_URL || "#start";

/** The landing's own address: canonical links and hreflang. */
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

/** Section anchors: the header menu and the sections share them. */
export const SECTION = {
  how: "how",
  deliverables: "deliverables",
  audiences: "audiences",
  pricing: "pricing",
  faq: "faq",
  principles: "principles",
  start: "start",
} as const;
