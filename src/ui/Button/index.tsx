import type { ReactNode } from "react";
import { Icon } from "@/ui/Icon";
import styles from "./Button.module.css";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  size?: "md" | "lg";
  arrow?: boolean;
  /** Extra class from the caller, e.g. colours for the always-dark header */
  className?: string;
};

// Every button of the landing is a link: to the app or to a section.
export function Button({
  href,
  children,
  variant = "primary",
  size = "md",
  arrow = false,
  className,
}: Props) {
  const classes = [styles.button, styles[variant], styles[size], className].filter(Boolean).join(" ");
  return (
    <a className={classes} href={href}>
      {children}
      {arrow && <Icon name="arrow" size={18} />}
    </a>
  );
}
