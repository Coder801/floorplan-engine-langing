import type { ReactNode } from "react";
import { APP_URL } from "@/config/site";
import { LOCALES, type Locale } from "@/i18n/locales";
import { Button } from "@/ui/Button";
import { Container } from "@/ui/Container";
import { Icon } from "@/ui/Icon";
import { Logo } from "@/ui/Logo";
import { panelId } from "@/ui/Panel";
import { PANELS } from "../panels";
import type { SectionProps } from "../types";
import styles from "./Header.module.css";
import { MobileMenu } from "./MobileMenu";
import { PastHero } from "./PastHero";
import { ThemeToggle } from "./ThemeToggle";

const LANGUAGE = {
  uk: { short: "UA", name: "Українська" },
  ru: { short: "RU", name: "Русский" },
  en: { short: "EN", name: "English" },
} as const;

// The open panel's item is marked: the panels are native popovers, so the state is in CSS
// (:popover-open), one selector per panel. The mark is the token the current language uses too
// (--mark-current, as .languages a[aria-current]); the bar is dark in both schemes
const openItemCss = `${PANELS.map(({ id }) => `html:has(#${panelId(id)}:popover-open) [data-nav] [popovertarget="${panelId(id)}"]`).join(",\n")} {
  color: var(--header-text);
  box-shadow: var(--mark-current);
}`;

export function Header({ content, locale }: SectionProps) {
  const { nav } = content;
  // Three items, all of them panels over the page; the story's step bar under the header is
  // the way through the page itself. The chevron says "opens a sheet"
  const items = PANELS.map(({ id, label }) => (
    <li key={id}>
      <button type="button" popoverTarget={panelId(id)}>
        {nav[label]}
        <Icon name="up" size={14} className={styles.chevron} />
      </button>
    </li>
  ));

  // The codes in a row: in the phone menu, where there is room for all three
  const languageRow = (
    <ul className={styles.languages} aria-label={nav.language}>
      {LOCALES.map((code) => (
        <li key={code}>
          <LanguageLink code={code} locale={locale}>
            {LANGUAGE[code].short}
          </LanguageLink>
        </li>
      ))}
    </ul>
  );

  return (
    <header className={styles.header}>
      <PastHero />
      <style>{openItemCss}</style>
      <Container className={styles.bar}>
        <a href={`/${locale}`} className={styles.home}>
          <Logo />
        </a>
        <nav className={styles.nav} aria-label={nav.sections} data-nav>
          <ul>{items}</ul>
        </nav>
        <div className={styles.tools}>
          {/* The bar: the current language with a list of all three under it */}
          <MobileMenu
            className={styles.langMenu}
            label={nav.language}
            summary={
              <>
                <span lang={locale}>{LANGUAGE[locale].short}</span>
                <Icon name="down" size={14} />
              </>
            }
          >
            <ul className={styles.langList}>
              {LOCALES.map((code) => (
                <li key={code}>
                  <LanguageLink code={code} locale={locale}>
                    <span className={styles.langCode}>{LANGUAGE[code].short}</span>
                    {LANGUAGE[code].name}
                  </LanguageLink>
                </li>
              ))}
            </ul>
          </MobileMenu>
          <ThemeToggle labels={content.theme} className={styles.theme} />
          {/* "Sign in" while the first screen's buttons are in sight; past them the filled
              upload button takes its place (PastHero) */}
          <div className={styles.account}>
            <Button href={APP_URL} variant="secondary" className={styles.signIn}>
              {nav.signIn}
            </Button>
            <Button href={APP_URL} arrow className={styles.upload}>
              {content.hero.primary}
            </Button>
          </div>
          {/* Phone: the items fold into a menu; on the narrowest screens (an iPhone) the
              languages go into it too, and the bar keeps the logo, the theme and the menu */}
          <MobileMenu className={styles.menu} label={nav.sections}>
            <div className={styles.menuPanel}>
              <ul className={styles.menuItems}>{items}</ul>
              <div className={styles.menuSettings}>{languageRow}</div>
            </div>
          </MobileMenu>
        </div>
      </Container>
    </header>
  );
}

function LanguageLink({ code, locale, children }: { code: Locale; locale: Locale; children: ReactNode }) {
  return (
    <a
      href={`/${code}`}
      hrefLang={code}
      lang={code}
      title={LANGUAGE[code].name}
      aria-current={code === locale ? "true" : undefined}
    >
      {children}
    </a>
  );
}
