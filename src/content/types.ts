// The shape of the landing text. Every language is one constant of this type (uk.ts, ru.ts,
// en.ts): a missing string is a compile error. The brand name is not here — BRAND in
// src/config/site.ts, it is the same on every language.

import type { IconName } from "@/ui/Icon";

export type Card = { title: string; text: string };
export type IconCard = Card & { icon: IconName };
export type CableNote = { title: string; cable: string; route: string };

export type Content = {
  meta: { title: string; description: string };
  /** The header: the names of the panels it opens (PANELS), the sign-in and the menus. */
  nav: {
    deliverables: string;
    pricing: string;
    faq: string;
    signIn: string;
    /** Closes a section opened over the page */
    close: string;
    language: string;
    sections: string;
  };
  /** The header's colour scheme button: what each choice is called (the current one is announced) */
  theme: { system: string; light: string; dark: string };
  hero: {
    eyebrow: string;
    title: string;
    lead: string;
    primary: string;
    secondary: string;
    facts: string[];
    /** The cue at the bottom of the first screen: scroll down to the story. */
    scroll: string;
  };
  /** The scroll story under the first screen: the way of a project from the design sheet to
   *  the estimate. Each chapter is a screen of text; the stage beside it plays its scene. */
  story: {
    /** The stage's name for screen readers. */
    label: string;
    /** The uploaded file's name on the stage, in the first chapter. */
    file: string;
    /** In order: input, reading, questions, model, drawings, estimate. `label` is the short
     *  name on the stage's step bar; `text` is one paragraph or a list of them. */
    chapters: { label: string; title: string; text: string | readonly string[] }[];
    /** The illustrative design sheet: what it is. */
    sheet: { caption: string };
    /** Tags of the reading on the sheet and the "matched to the source" stamp. */
    reading: { wall: string; window: string; socket: string; checked: string };
    /** Questions about what the design project does not say, with the answers. */
    questions: { q: string; a: string }[];
  };
  /** Room names and labels on the drawing and the design sheet. */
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
  /** The 3D model of the same flat. */
  model: {
    caption: string;
    /** Callouts on a lighting and a socket cable; route has the length with the local decimal sign. */
    cables: { light: CableNote; socket: CableNote };
  };
  /** An example estimate counted from the drawing, in sections (rough-in works, finishing works,
   *  materials); the story shows the first one. */
  estimate: {
    caption: string;
    columns: { item: string; unit: string; qty: string };
    sheets: { title: string; rows: { item: string; unit: string; qty: string }[] }[];
    note: string;
  };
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
