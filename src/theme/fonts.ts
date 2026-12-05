// Theme fonts, self-hosted by next/font at build time (no request to Google from the visitor).
// Onest for text: the template's DM Sans has no Cyrillic, Onest is a close geometric sans that
// has it. IBM Plex Mono for labels on drawings, Chakra Petch only for the brand.
// They become --font-sans, --font-mono and --font-brand; tokens.css builds on them.

import { Chakra_Petch, IBM_Plex_Mono, Onest } from "next/font/google";

const sans = Onest({
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  weight: ["400", "500", "700"],
  display: "swap",
  variable: "--font-sans",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-mono",
});

const brand = Chakra_Petch({
  subsets: ["latin"],
  weight: ["600"],
  display: "swap",
  variable: "--font-brand",
});

export const fontVariables = [sans.variable, mono.variable, brand.variable].join(" ");
