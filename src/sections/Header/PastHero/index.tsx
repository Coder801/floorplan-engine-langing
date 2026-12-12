"use client";

import { useEffect } from "react";

// Marks <html data-past-hero> while the first screen's buttons ([data-hero-actions]) are above
// the screen, under the header: the header then swaps "Sign in" for the upload button
// (Header.module.css), so the main action is always one click away. Without script the header
// keeps "Sign in".
export function PastHero() {
  useEffect(() => {
    const target = document.querySelector("[data-hero-actions]");
    if (!target) return;
    const html = document.documentElement;
    const header = parseFloat(getComputedStyle(html).getPropertyValue("--header-h")) || 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        // Gone upwards, not below the screen (a short window can show the hero's top only)
        html.toggleAttribute("data-past-hero", !entry.isIntersecting && entry.boundingClientRect.top < header);
      },
      { rootMargin: `-${header}px 0px 0px 0px` },
    );
    observer.observe(target);
    return () => {
      observer.disconnect();
      html.removeAttribute("data-past-hero");
    };
  }, []);
  return null;
}
