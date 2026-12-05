"use client";

import { AnimatePresence, motion } from "framer-motion";
import { MenuIcon, XIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { APP_URL, SECTION } from "@/config/site";
import { LOCALES } from "@/i18n/locales";
import { Button } from "@/ui/Button";
import { cn } from "@/ui/cn";
import { Logo } from "@/ui/Logo";
import type { SectionProps } from "../types";

const LANGUAGE = {
  uk: { short: "UA", name: "Українська" },
  ru: { short: "RU", name: "Русский" },
  en: { short: "EN", name: "English" },
} as const;

// The template's navbar: a fixed glass bar that gets denser once the page scrolls. Section
// anchors on wide screens; on phones they fold into a panel under the bar.
export function Header({ content, locale }: SectionProps) {
  const { nav } = content;
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const links = [
    [SECTION.how, nav.how],
    [SECTION.deliverables, nav.deliverables],
    [SECTION.audiences, nav.audiences],
    [SECTION.pricing, nav.pricing],
    [SECTION.faq, nav.faq],
  ] as const;

  const languages = (
    <ul className="flex items-center gap-0.5" aria-label={nav.language}>
      {LOCALES.map((code) => (
        <li key={code}>
          <a
            href={`/${code}`}
            hrefLang={code}
            lang={code}
            title={LANGUAGE[code].name}
            aria-current={code === locale ? "true" : undefined}
            className="rounded-full px-2.5 py-1.5 text-xs font-semibold text-muted-foreground transition-colors hover:text-foreground aria-[current]:bg-muted aria-[current]:text-foreground"
          >
            {LANGUAGE[code].short}
          </a>
        </li>
      ))}
    </ul>
  );

  return (
    <header className={cn("fixed inset-x-0 top-0 z-50 transition-all duration-300", scrolled ? "py-2.5" : "py-4")}>
      <div className="container-wide">
        <div className="relative isolate flex h-14 items-center justify-between gap-4 rounded-2xl px-4 lg:px-5">
          {/* Glass on its own layer: backdrop-filter on the bar would break blur in the panel */}
          <div
            aria-hidden
            className={cn(
              "absolute inset-0 -z-10 rounded-2xl transition-all duration-300",
              scrolled || open ? "shadow-[0_8px_32px_-12px_rgba(0,0,0,0.4)] glass-strong" : "glass",
            )}
          />
          <a href={`/${locale}`}>
            <Logo />
          </a>

          <nav className="hidden items-center lg:flex" aria-label={nav.sections}>
            <ul className="flex items-center">
              {links.map(([id, label]) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    className="rounded-full px-3.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-1.5">
            <div className="hidden sm:block">{languages}</div>
            <Button href={APP_URL} className="hidden sm:inline-flex">
              {nav.signIn}
            </Button>
            <button
              type="button"
              className="grid size-10 cursor-pointer place-items-center rounded-full text-foreground transition-colors hover:bg-muted/60 lg:hidden"
              aria-label={nav.sections}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <XIcon className="size-5" /> : <MenuIcon className="size-5" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {open ? (
            <motion.nav
              id="mobile-menu"
              aria-label={nav.sections}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              className="mt-2 rounded-2xl p-3 shadow-2xl glass-strong lg:hidden"
            >
              <ul className="flex flex-col">
                {links.map(([id, label]) => (
                  <li key={id} className="border-b last:border-b-0">
                    <a
                      href={`#${id}`}
                      onClick={() => setOpen(false)}
                      className="flex px-2 py-3.5 text-sm font-medium transition-colors hover:text-primary"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-3 flex items-center justify-between gap-3 sm:hidden">
                {languages}
                <Button href={APP_URL}>{nav.signIn}</Button>
              </div>
            </motion.nav>
          ) : null}
        </AnimatePresence>
      </div>
    </header>
  );
}
