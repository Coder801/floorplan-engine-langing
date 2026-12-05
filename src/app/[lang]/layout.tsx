import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { BRAND, SITE_URL } from "@/config/site";
import { getContent } from "@/content";
import { isLocale, LOCALES } from "@/i18n/locales";
import { fontVariables } from "@/theme/fonts";
import "@/theme/globals.css";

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

// The browser chrome matches the page background (--background in globals.css) of each scheme.
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f8fc" },
    { media: "(prefers-color-scheme: dark)", color: "#050816" },
  ],
};

export default async function RootLayout({ children, params }: Params & { children: ReactNode }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return (
    <html lang={lang} className={fontVariables}>
      <head>
        {/* Reveal animations start hidden; without JavaScript they never run, so show them as is */}
        <noscript>
          <style>{"[data-reveal]{opacity:1!important;transform:none!important}"}</style>
        </noscript>
      </head>
      <body className="min-h-full font-sans antialiased">{children}</body>
    </html>
  );
}
