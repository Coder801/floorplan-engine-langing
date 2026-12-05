import type { Locale } from "@/i18n/locales";
import { en } from "./en";
import { ru } from "./ru";
import type { Content } from "./types";
import { uk } from "./uk";

export type { Card, Content, IconKey } from "./types";

const CONTENT: Record<Locale, Content> = { uk, ru, en };

export function getContent(locale: Locale): Content {
  return CONTENT[locale];
}
