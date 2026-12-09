// The shape of the landing text. Every language is one constant of this type (uk.ts, ru.ts,
// en.ts): a missing string is a compile error. The brand name is not here — BRAND in
// src/config/site.ts, it is the same on every language.

import type { IconName } from "@/ui/Icon";

export type Card = { title: string; text: string };
export type IconCard = Card & { icon: IconName };
export type CableNote = { title: string; cable: string; route: string };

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
    title: string;
    lead: string;
    primary: string;
    secondary: string;
    facts: string[];
    /** The hero slider: its group name and the three slide names (in the title blocks). */
    slides: { label: string; plan: string; model: string; estimate: string };
  };
  /** Room names and labels on the drawing in the hero. */
  figure: {
    caption: string;
    kitchen: string;
    living: string;
    bath: string;
    hall: string;
    panel: string;
    /** Room areas with the local decimal sign and unit: "24,3 м²". */
    livingArea: string;
    kitchenArea: string;
  };
  /** The 3D slide: a volume model of the same flat. */
  model: {
    caption: string;
    note: string;
    /** Callouts on a lighting and a socket cable; route has the length with the local decimal sign. */
    cables: { light: CableNote; socket: CableNote };
  };
  /** The estimate slide: an example estimate counted from the drawing, in sections (rough-in
   *  works, finishing works, materials); the first one is shown open. */
  estimate: {
    /** What the sheet shows, in its title block after the slide's name. */
    caption: string;
    columns: { item: string; unit: string; qty: string };
    sheets: { title: string; rows: { item: string; unit: string; qty: string }[] }[];
    note: string;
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
