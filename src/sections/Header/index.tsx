import { APP_URL, SECTION } from "@/config/site";
import { LOCALES } from "@/i18n/locales";
import { Button } from "@/ui/Button";
import { Container } from "@/ui/Container";
import { Logo } from "@/ui/Logo";
import { panelId } from "@/ui/Panel";
import { PANELS } from "../panels";
import type { SectionProps } from "../types";
import styles from "./Header.module.css";
import { MobileMenu } from "./MobileMenu";
import { ThemeToggle } from "./ThemeToggle";

const LANGUAGE = {
  uk: { short: "UA", name: "Українська" },
  ru: { short: "RU", name: "Русский" },
  en: { short: "EN", name: "English" },
} as const;

export function Header({ content, locale }: SectionProps) {
  const { nav } = content;
  // "How it works" is on the page; the rest open over it in panels (PANELS)
  const items = (
    <>
      <li>
        <a href={`#${SECTION.how}`}>{nav.how}</a>
      </li>
      {PANELS.map(({ id, label }) => (
        <li key={id}>
          <button type="button" popoverTarget={panelId(id)}>
            {nav[label]}
          </button>
        </li>
      ))}
    </>
  );

  // Twice on the page: in the bar, and on a phone in the menu instead
  const languages = (
    <ul className={styles.languages} aria-label={nav.language}>
      {LOCALES.map((code) => (
        <li key={code}>
          <a
            href={`/${code}`}
            hrefLang={code}
            lang={code}
            title={LANGUAGE[code].name}
            aria-current={code === locale ? "true" : undefined}
          >
            {LANGUAGE[code].short}
          </a>
        </li>
      ))}
    </ul>
  );

  return (
    <header className={styles.header}>
      <Container className={styles.bar}>
        <a href={`/${locale}`} className={styles.home}>
          <Logo />
        </a>
        <nav className={styles.nav} aria-label={nav.sections}>
          <ul>{items}</ul>
        </nav>
        <div className={styles.tools}>
          {languages}
          <ThemeToggle labels={content.theme} className={styles.theme} />
          {/* Outlined, not filled: the filled accent pill is the hero's primary action */}
          <Button href={APP_URL} variant="secondary" className={styles.signIn}>
            {nav.signIn}
          </Button>
          {/* Phone: the section links and buttons fold into a menu; on the narrowest screens
              (an iPhone) the languages and the theme go into it too, and the bar keeps only
              the mark and the menu */}
          <MobileMenu className={styles.menu} label={nav.sections}>
            <div className={styles.menuPanel}>
              <ul className={styles.menuItems}>{items}</ul>
              <div className={styles.menuSettings} data-keep-open>
                {languages}
                <ThemeToggle labels={content.theme} className={styles.theme} />
              </div>
            </div>
          </MobileMenu>
        </div>
      </Container>
    </header>
  );
}
