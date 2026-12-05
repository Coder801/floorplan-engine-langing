import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { BRAND, SITE_URL } from "@/config/site";
import { getContent } from "@/content";
import { isLocale, LOCALES } from "@/i18n/locales";
import { fontVariables } from "@/theme/fonts";
import "@/theme/tokens.css";
import "@/theme/global.css";

// Root layout: one per language. Pages are prerendered for every locale at build time
// (static HTML, rendered on the server); other values of [lang] are 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

type Params = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const { meta } = getContent(lang);
  const title = `${BRAND} — ${meta.title}`;
  return {
    metadataBase: new URL(SITE_URL),
    title,
    description: meta.description,
    alternates: {
      canonical: `/${lang}`,
      languages: Object.fromEntries(LOCALES.map((code) => [code, `/${code}`])),
    },
    openGraph: { title, description: meta.description, siteName: BRAND, locale: lang, type: "website" },
  };
}

// The browser chrome matches the dark header bar (--header-bg) in both schemes.
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#101010" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
};

export default async function RootLayout({ children, params }: Params & { children: ReactNode }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return (
    <html lang={lang} className={fontVariables}>
      <body>{children}</body>
    </html>
  );
}
