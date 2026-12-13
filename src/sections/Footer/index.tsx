import { BRAND } from "@/config/site";
import { Container } from "@/ui/Container";
import { Logo } from "@/ui/Logo";
import type { SectionProps } from "../types";
import styles from "./Footer.module.css";

// The year is the build year: pages are static, a rebuild once a year is enough.
const YEAR = new Date().getFullYear();

export function Footer({ content }: SectionProps) {
  return (
    <footer className={styles.footer}>
      {/* Three cells of one grid: the mark, the tagline and the rights in one row on wide
          screens, one under another on narrow ones, at the same places in every language */}
      <Container className={styles.bar}>
        <Logo />
        <p className={styles.note}>{content.footer.tagline}</p>
        <p className={`${styles.note} ${styles.rights}`}>
          © {YEAR} {BRAND}. {content.footer.rights}
        </p>
      </Container>
    </footer>
  );
}
