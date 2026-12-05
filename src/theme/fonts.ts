// Theme fonts, self-hosted by next/font at build time (no request to Google from the visitor).
// The template's Inter stays for text; its display face (Bricolage Grotesque) has no Cyrillic,
// Manrope takes its place. JetBrains Mono for small labels, Chakra Petch only for the brand.
// They become --font-body, --font-display, --font-code and --font-logo; globals.css builds on them.

import { Chakra_Petch, Inter, JetBrains_Mono, Manrope } from "next/font/google";

const body = Inter({
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  display: "swap",
  variable: "--font-body",
});

const display = Manrope({
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
  variable: "--font-display",
});

const code = JetBrains_Mono({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-code",
});

const logo = Chakra_Petch({
  subsets: ["latin"],
  weight: ["600"],
  display: "swap",
  variable: "--font-logo",
});

export const fontVariables = [body.variable, display.variable, code.variable, logo.variable].join(" ");
