"use client";

import { useEffect } from "react";
import { refreshScrollTriggers } from "@/lib/scrollTriggerSafe";

const FALLBACK_PX = 104;

/**
 * Measures the fixed announcement + nav stack and writes --header-h on <html>.
 * Recomputes on resize / element size changes.
 * Uses the nav bar row only (not the mobile dropdown) so open menus don't inflate the offset.
 */
export default function HeaderMetrics() {
  useEffect(() => {
    const root = document.documentElement;
    let lastH = -1;

    const measure = () => {
      const ann = document.querySelector<HTMLElement>("[data-site-announcement]");
      const navBar = document.querySelector<HTMLElement>("[data-site-nav-bar]");

      const annH = ann ? ann.getBoundingClientRect().height : 0;
      const navH = navBar ? navBar.getBoundingClientRect().height : 0;
      let h = Math.ceil(annH + navH);
      if (h < 1) h = FALLBACK_PX;

      root.style.setProperty("--header-h", `${h}px`);

      if (h !== lastH) {
        lastH = h;
        refreshScrollTriggers(0);
        refreshScrollTriggers(120);
      }
    };

    measure();

    const ro = new ResizeObserver(() => measure());
    const ann = document.querySelector("[data-site-announcement]");
    const navBar = document.querySelector("[data-site-nav-bar]");
    if (ann) ro.observe(ann);
    if (navBar) ro.observe(navBar);

    window.addEventListener("resize", measure);
    const fontsReady = document.fonts?.ready.then(() => measure());

    const t1 = window.setTimeout(measure, 50);
    const t2 = window.setTimeout(measure, 300);

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      void fontsReady;
    };
  }, []);

  return null;
}

/** Read current --header-h in px (client only). */
export function getHeaderOffsetPx(): number {
  if (typeof window === "undefined") return FALLBACK_PX;
  const raw = getComputedStyle(document.documentElement)
    .getPropertyValue("--header-h")
    .trim();
  const n = parseFloat(raw);
  return Number.isFinite(n) && n > 0 ? n : FALLBACK_PX;
}
