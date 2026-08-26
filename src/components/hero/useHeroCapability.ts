"use client";

import { useEffect, useState, type RefObject } from "react";

export type HeroMode = "full3d" | "lite2d" | "static";

function detectMode(): HeroMode {
  if (typeof window === "undefined") return "lite2d";

  const reduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  if (reduced) return "static";

  const nav = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { saveData?: boolean; effectiveType?: string };
  };

  const saveData = Boolean(nav.connection?.saveData);
  const slowNet =
    nav.connection?.effectiveType === "slow-2g" ||
    nav.connection?.effectiveType === "2g";
  const lowMem =
    typeof nav.deviceMemory === "number" && nav.deviceMemory <= 4;
  const lowCpu =
    typeof navigator.hardwareConcurrency === "number" &&
    navigator.hardwareConcurrency > 0 &&
    navigator.hardwareConcurrency <= 4;
  const smallScreen = window.matchMedia("(max-width: 768px)").matches;
  const coarse = window.matchMedia("(pointer: coarse)").matches;

  if (saveData || slowNet || smallScreen || (coarse && smallScreen)) {
    return "lite2d";
  }

  if (lowMem || (lowCpu && coarse)) {
    return "lite2d";
  }

  return "full3d";
}

/**
 * Chooses hero experience: full Three.js, lightweight 2D, or static (reduced motion).
 */
export function useHeroCapability() {
  const [mode, setMode] = useState<HeroMode>("lite2d");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const apply = () => setMode(detectMode());
    apply();
    setReady(true);

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const width = window.matchMedia("(max-width: 768px)");
    motion.addEventListener("change", apply);
    width.addEventListener("change", apply);

    return () => {
      motion.removeEventListener("change", apply);
      width.removeEventListener("change", apply);
    };
  }, []);

  return { mode, ready };
}

/** IntersectionObserver — true when hero is near the viewport */
export function useNearViewport<T extends Element>(
  ref: RefObject<T | null>,
  rootMargin = "200px 0px",
) {
  const [near, setNear] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin, threshold: 0 },
    );

    io.observe(el);
    return () => io.disconnect();
  }, [ref, rootMargin]);

  return near;
}
