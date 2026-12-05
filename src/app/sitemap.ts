import type { MetadataRoute } from "next";
import { SITE_URL } from "@/config/site";
import { LOCALES } from "@/i18n/locales";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(LOCALES.map((code) => [code, `${SITE_URL}/${code}`]));
  return LOCALES.map((code) => ({ url: `${SITE_URL}/${code}`, alternates: { languages } }));
}
