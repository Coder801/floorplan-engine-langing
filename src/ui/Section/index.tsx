import type { ReactNode } from "react";
import { Container } from "@/ui/Container";
import styles from "./Section.module.css";

type Props = {
  /** The anchor in the URL (#pricing); the h2 inside is `${id}-title`. */
  id: string;
  children: ReactNode;
  tone?: "plain" | "raised";
};

/** A page section: vertical rhythm, the anchor and the background band. */
export function Section({ id, children, tone = "plain" }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`${styles.section} ${styles[tone]}`}>
      <Container>{children}</Container>
    </section>
  );
}
