"use client";

import {
  createContext,
  useContext,
  useMemo,
  useRef,
  useState,
  useCallback,
  type MutableRefObject,
  type ReactNode,
} from "react";

type HeroScrollValue = {
  /** Reactive 0..1 progress (for React UI consumers) */
  progress: number;
  /** Imperative ref updated every scrub tick — prefer this inside useFrame */
  progressRef: MutableRefObject<number>;
  setProgress: (value: number) => void;
};

const HeroScrollContext = createContext<HeroScrollValue | null>(null);

export function HeroScrollProvider({ children }: { children: ReactNode }) {
  const progressRef = useRef(0);
  const [progress, setProgressState] = useState(0);

  const setProgress = useCallback((value: number) => {
    const next = Math.min(1, Math.max(0, value));
    progressRef.current = next;
    setProgressState((prev) => (Math.abs(prev - next) < 0.001 ? prev : next));
  }, []);

  const value = useMemo(
    () => ({ progress, progressRef, setProgress }),
    [progress, progressRef, setProgress],
  );

  return (
    <HeroScrollContext.Provider value={value}>
      {children}
    </HeroScrollContext.Provider>
  );
}

export function useHeroScroll() {
  const ctx = useContext(HeroScrollContext);
  if (!ctx) {
    throw new Error("useHeroScroll must be used within HeroScrollProvider");
  }
  return ctx;
}

/** Reactive progress for React trees outside the canvas */
export function useHeroScrollProgress() {
  const ctx = useContext(HeroScrollContext);
  return ctx?.progress ?? 0;
}
