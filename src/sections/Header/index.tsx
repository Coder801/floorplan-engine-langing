import { APP_URL, SECTION } from "@/config/site";
import { LOCALES } from "@/i18n/locales";
import { Button } from "@/ui/Button";
import { Container } from "@/ui/Container";
import { Logo } from "@/ui/Logo";
import type { SectionProps } from "../types";
import styles from "./Header.module.css";
import { MobileMenu } from "./MobileMenu";

const LANGUAGE = {
  uk: { short: "UA", name: "Українська" },
  ru: { short: "RU", name: "Русский" },
  en: { short: "EN", name: "English" },
} as const;

export function Header({ content, locale }: SectionProps) {
  const { nav } = content;
  const links = [
    [SECTION.how, nav.how],
    [SECTION.deliverables, nav.deliverables],
    [SECTION.audiences, nav.audiences],
    [SECTION.pricing, nav.pricing],
    [SECTION.faq, nav.faq],
  ] as const;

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
          <ul>
            {links.map(([id, label]) => (
              <li key={id}>
                <a href={`#${id}`}>{label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className={styles.tools}>
          {languages}
          {/* Outlined, not filled: the filled accent pill is the hero's primary action */}
          <Button href={APP_URL} variant="secondary" className={styles.signIn}>
            {nav.signIn}
          </Button>
          {/* Phone: the section links fold into a menu */}
          <MobileMenu className={styles.menu} label={nav.sections}>
            <ul>
              {links.map(([id, label]) => (
                <li key={id}>
                  <a href={`#${id}`}>{label}</a>
                </li>
              ))}
            </ul>
          </MobileMenu>
        </div>
      </Container>
      {/* How far the page is read: a CSS scroll-driven bar along the bottom edge */}
      <span className={styles.progress} aria-hidden="true" />
    </header>
  );
}
