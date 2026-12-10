"use client";

import { isForcedTheme, nextTheme, THEME_KEY, THEMES, type Theme } from "@/theme/theme";
import { Icon, type IconName } from "@/ui/Icon";
import styles from "./ThemeToggle.module.css";

const ICON: Record<Theme, IconName> = { system: "auto", light: "sun", dark: "moon" };

type Labels = Record<Theme, string>;

// One button cycles the scheme: system → light → dark. Which icon and label show is decided by
// CSS from data-theme on <html> (set before the first paint by THEME_SCRIPT), so the server's
// HTML is right for every visitor and nothing flips after hydration.
export function ThemeToggle({ labels, className }: { labels: Labels; className?: string }) {
  const toggle = () => {
    const root = document.documentElement;
    const current: Theme = isForcedTheme(root.dataset.theme) ? root.dataset.theme : "system";
    const next = nextTheme(current);
    if (next === "system") delete root.dataset.theme;
    else root.dataset.theme = next;
    try {
      if (next === "system") localStorage.removeItem(THEME_KEY);
      else localStorage.setItem(THEME_KEY, next);
    } catch {
      // Storage may be unavailable: the choice lasts until the page is left
    }
  };

  return (
    <button type="button" className={`${styles.toggle} ${className ?? ""}`} onClick={toggle}>
      {THEMES.map((theme) => (
        <span key={theme} className={styles.state} data-state={theme} title={labels[theme]}>
          <Icon name={ICON[theme]} size={18} />
          <span className={styles.label}>{labels[theme]}</span>
        </span>
      ))}
    </button>
  );
}
