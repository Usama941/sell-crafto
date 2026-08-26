"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePrefersReducedMotion } from "@/hooks/useMotionPreference";

gsap.registerPlugin(ScrollTrigger);

const TONES: Record<string, { a: string; b: string }> = {
  hero: { a: "59, 15, 145", b: "124, 58, 237" },
  intro: { a: "40, 12, 90", b: "157, 92, 255" },
  services: { a: "30, 10, 70", b: "124, 58, 237" },
  results: { a: "50, 18, 110", b: "249, 115, 22" },
  work: { a: "35, 12, 80", b: "157, 92, 255" },
  clients: { a: "25, 10, 55", b: "100, 100, 120" },
  contact: { a: "59, 15, 145", b: "249, 115, 22" },
};

/**
 * Soft section-to-section atmosphere shifts via CSS variables on <html>.
 */
export default function SectionTransitions() {
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced) return;

    const sections = gsap.utils.toArray<HTMLElement>("main section[id]");
    if (!sections.length) return;

    const root = document.documentElement;

    const apply = (tone: { a: string; b: string }) => {
      root.style.setProperty("--atm-a", tone.a);
      root.style.setProperty("--atm-b", tone.b);
    };

    const ctx = gsap.context(() => {
      sections.forEach((section) => {
        const tone = TONES[section.id] ?? TONES.hero;
        ScrollTrigger.create({
          trigger: section,
          start: "top 55%",
          end: "bottom 45%",
          onEnter: () => apply(tone),
          onEnterBack: () => apply(tone),
        });
      });
    });

    return () => ctx.revert();
  }, [reduced]);

  return null;
}
