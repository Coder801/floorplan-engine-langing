import type { ReactNode } from "react";
import { Icon } from "@/ui/Icon";
import styles from "./Button.module.css";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  size?: "md" | "lg";
  arrow?: boolean;
};

// Every button of the landing is a link: to the app or to a section.
export function Button({ href, children, variant = "primary", size = "md", arrow = false }: Props) {
  return (
    <a className={`${styles.button} ${styles[variant]} ${styles[size]}`} href={href}>
      {children}
      {arrow && <Icon name="arrow" size={18} />}
    </a>
  );
}
