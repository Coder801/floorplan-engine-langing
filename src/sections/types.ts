import type { Content } from "@/content";
import type { Locale } from "@/i18n/locales";

/** Every section takes the same props: a theme's section can replace ours one for one. */
export type SectionProps = { content: Content; locale: Locale };
