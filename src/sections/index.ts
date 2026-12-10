// The page: sections in display order, and the sections that open over it in panels (the
// header's buttons open them). To drop, reorder or swap a section (for example, a theme's
// version), change these lists; Header and Footer are placed by the page itself.

import type { ComponentType } from "react";
import { Cta } from "./Cta";
import { Principles } from "./Principles";
import { Story } from "./Story";
import type { SectionProps } from "./types";

export { Footer } from "./Footer";
export { Header } from "./Header";
export { PANELS } from "./panels";
export type { SectionProps } from "./types";

export const SECTIONS: ComponentType<SectionProps>[] = [Story, Principles, Cta];
