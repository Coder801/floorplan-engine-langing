// The sections that open over the page in panels (ui/Panel), in the header's order: the
// anchor, the header's name for it (nav) and the section. Apart from index.ts, so the header can
// read it without importing itself.

import type { ComponentType } from "react";
import type { Content } from "@/content";
import { SECTION } from "@/config/site";
import { Audiences } from "./Audiences";
import { Deliverables } from "./Deliverables";
import { Faq } from "./Faq";
import { Pricing } from "./Pricing";
import type { SectionProps } from "./types";

export const PANELS: { id: string; label: keyof Content["nav"]; Section: ComponentType<SectionProps> }[] = [
  { id: SECTION.deliverables, label: "deliverables", Section: Deliverables },
  { id: SECTION.audiences, label: "audiences", Section: Audiences },
  { id: SECTION.pricing, label: "pricing", Section: Pricing },
  { id: SECTION.faq, label: "faq", Section: Faq },
];
