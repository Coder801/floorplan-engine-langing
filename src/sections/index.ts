// The page body: sections in display order. To drop, reorder or swap a section (for example,
// a theme's version), change this list; Header and Footer are placed by the page itself.

import type { ComponentType } from "react";
import { Audiences } from "./Audiences";
import { Cta } from "./Cta";
import { Deliverables } from "./Deliverables";
import { Faq } from "./Faq";
import { Hero } from "./Hero";
import { Idea } from "./Idea";
import { Pricing } from "./Pricing";
import { Principles } from "./Principles";
import { Steps } from "./Steps";
import type { SectionProps } from "./types";

export { Footer } from "./Footer";
export { Header } from "./Header";
export type { SectionProps } from "./types";

export const SECTIONS: ComponentType<SectionProps>[] = [
  Hero,
  Idea,
  Steps,
  Deliverables,
  Audiences,
  Pricing,
  Principles,
  Faq,
  Cta,
];
