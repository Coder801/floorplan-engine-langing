"use client";

import { useEffect } from "react";

const openPanel = () => {
  try {
    return document.querySelector<HTMLElement>("[popover]:popover-open");
  } catch {
    // A browser without popovers has no panels open
    return null;
  }
};

/** One per page, next to the panels. A click outside an open panel only closes it: the native
 *  popover closes on that press, but the click itself would still reach the page under the
 *  dimmed backdrop and follow a link or press a button there. The header is not dimmed and stays
 *  live (another panel's button switches panels). */
export function PanelGuard() {
  useEffect(() => {
    let swallow = false;
    const onPointerDown = (event: PointerEvent) => {
      const panel = openPanel();
      const target = event.target as Element | null;
      swallow = panel !== null && target !== null && !panel.contains(target) && !target.closest("header");
    };
    const onClick = (event: MouseEvent) => {
      if (!swallow) return;
      swallow = false;
      event.preventDefault();
      event.stopPropagation();
      openPanel()?.hidePopover();
    };
    document.addEventListener("pointerdown", onPointerDown, true);
    document.addEventListener("click", onClick, true);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown, true);
      document.removeEventListener("click", onClick, true);
    };
  }, []);
  return null;
}
