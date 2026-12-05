// The shape of the landing text. Every language is one constant of this type (uk.ts, ru.ts,
// en.ts): a missing string is a compile error. The brand name is not here — BRAND in
// src/config/site.ts, it is the same on every language.

/** Icons a dictionary may name; sections map them to the drawn icons (src/ui/icons.ts). */
export type IconKey = "plan" | "model" | "socket" | "bulb" | "route" | "drop" | "wall" | "sheet" | "file";

export type Card = { title: string; text: string };
export type IconCard = Card & { icon: IconKey };

export type Content = {
  meta: { title: string; description: string };
  nav: {
    how: string;
    deliverables: string;
    audiences: string;
    pricing: string;
    faq: string;
    signIn: string;
    language: string;
    sections: string;
  };
  hero: {
    eyebrow: string;
    /** The first line, in the gradient; `subtitle` continues it below. */
    title: string;
    subtitle: string;
    lead: string;
    primary: string;
    secondary: string;
    facts: string[];
    /** The window beside the copy: what the set contains, as tiles without figures. */
    panel: { label: string; items: IconCard[]; note: string };
  };
  idea: {
    eyebrow: string;
    title: string;
    lead: string;
    input: { label: string; title: string; text: string };
    outputs: { label: string; items: string[] };
  };
  steps: { eyebrow: string; title: string; lead: string; items: Card[] };
  deliverables: { eyebrow: string; title: string; lead: string; items: IconCard[] };
  audiences: {
    eyebrow: string;
    title: string;
    lead: string;
    /** `cta: null` — the app is not open for this audience yet: the card has no button. */
    items: {
      kind: "home" | "studio";
      tag: string;
      title: string;
      text: string;
      points: string[];
      cta: string | null;
    }[];
  };
  pricing: {
    eyebrow: string;
    title: string;
    lead: string;
    plans: {
      tag: string;
      name: string;
      price: string;
      text: string;
      points: string[];
      /** null — no timing to promise yet (a plan that is not launched). */
      timing: string | null;
      /** null — the plan cannot be started yet: no button. */
      cta: string | null;
    }[];
    footnote: string;
  };
  principles: { eyebrow: string; title: string; items: Card[] };
  faq: { eyebrow: string; title: string; items: { q: string; a: string }[] };
  cta: { title: string; text: string; button: string };
  footer: { tagline: string; rights: string };
};
