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
      <Container className={styles.bar}>
        <div className={styles.brand}>
          <Logo />
          <p>{content.footer.tagline}</p>
        </div>
        <p className={styles.rights}>
          © {YEAR} {BRAND}. {content.footer.rights}
        </p>
      </Container>
    </footer>
  );
}
