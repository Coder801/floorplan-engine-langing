// The sections that open over the page in panels (ui/Panel), in the header's order: the
// anchor, the header's name for it (nav) and the sections in it. "Who it is for" lives under
// "What you get": the header keeps three items. Apart from index.ts, so the header can
// read it without importing itself.

import type { ComponentType } from "react";
import type { Content } from "@/content";
import { SECTION } from "@/config/site";
import { Audiences } from "./Audiences";
import { Deliverables } from "./Deliverables";
import { Faq } from "./Faq";
import { Pricing } from "./Pricing";
import type { SectionProps } from "./types";

type PanelDef = { id: string; label: keyof Content["nav"]; Sections: ComponentType<SectionProps>[] };

export const PANELS: PanelDef[] = [
  { id: SECTION.deliverables, label: "deliverables", Sections: [Deliverables, Audiences] },
  { id: SECTION.pricing, label: "pricing", Sections: [Pricing] },
  { id: SECTION.faq, label: "faq", Sections: [Faq] },
];
