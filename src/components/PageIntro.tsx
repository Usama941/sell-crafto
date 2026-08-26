"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePrefersReducedMotion } from "@/hooks/useMotionPreference";
import { useLenis } from "@/components/SmoothScrollProvider";
import { refreshScrollTriggers } from "@/lib/scrollTriggerSafe";

gsap.registerPlugin(ScrollTrigger);

/** Hard ceiling — loader is gone by this time no matter what */
const MAX_LOADER_MS = 2500;

type PageIntroValue = {
  introDone: boolean;
};

const PageIntroContext = createContext<PageIntroValue>({ introDone: false });

export function usePageIntro() {
  return useContext(PageIntroContext);
}

export function PageIntroProvider({ children }: { children: ReactNode }) {
  const [introDone, setIntroDone] = useState(false);
  const value = useMemo(() => ({ introDone }), [introDone]);
  const onComplete = useCallback(() => setIntroDone(true), []);

  return (
    <PageIntroContext.Provider value={value}>
      <PageIntroOverlay onComplete={onComplete} />
      {children}
    </PageIntroContext.Provider>
  );
}

function PageIntroOverlay({ onComplete }: { onComplete: () => void }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const lenis = useLenis();

  const lenisRef = useRef(lenis);
  const onCompleteRef = useRef(onComplete);
  const startedRef = useRef(false);
  const dismissedRef = useRef(false);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const [hidden, setHidden] = useState(false);

  lenisRef.current = lenis;
  onCompleteRef.current = onComplete;

  const restoreScroll = useCallback(() => {
    document.documentElement.style.removeProperty("overflow");
    document.documentElement.style.removeProperty("height");
    document.body.style.removeProperty("overflow");
    document.body.style.removeProperty("position");
    document.body.style.removeProperty("width");
    document.body.style.removeProperty("touch-action");
    try {
      lenisRef.current?.start();
    } catch {
      /* ignore */
    }
  }, []);

  const dismiss = useCallback(() => {
    if (dismissedRef.current) return;
    dismissedRef.current = true;

    timelineRef.current?.kill();
    timelineRef.current = null;

    const root = rootRef.current;
    if (root) {
      gsap.killTweensOf(root);
      gsap.killTweensOf(logoRef.current);
      root.style.opacity = "0";
      root.style.visibility = "hidden";
      root.style.pointerEvents = "none";
      root.style.display = "none";
    }

    restoreScroll();
    onCompleteRef.current();

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        restoreScroll();
        ScrollTrigger.refresh();
        refreshScrollTriggers(80);
        lenisRef.current?.start();
      });
    });

    setHidden(true);
  }, [restoreScroll]);

  const dismissRef = useRef(dismiss);
  dismissRef.current = dismiss;

  // Keep Lenis stopped only while the loader is up
  useEffect(() => {
    if (dismissedRef.current) {
      lenis?.start();
    } else {
      lenis?.stop();
    }
  }, [lenis]);

  // Hard timeout — always wins if the timeline stalls
  useEffect(() => {
    const id = window.setTimeout(() => {
      dismissRef.current();
    }, MAX_LOADER_MS);
    return () => window.clearTimeout(id);
  }, []);

  // Play intro once. startedRef blocks re-init; dismiss is always allowed.
  useEffect(() => {
    if (startedRef.current) return;
    startedRef.current = true;

    const root = rootRef.current;
    const logo = logoRef.current;

    if (!root || !logo) {
      dismissRef.current();
      return;
    }

    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    lenisRef.current?.stop();

    const prefersReduced =
      reduced ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      dismissRef.current();
      return;
    }

    gsap.set(logo, { autoAlpha: 0, y: 14, scale: 0.96 });
    gsap.set(root, { autoAlpha: 1, display: "flex" });

    const tl = gsap.timeline({
      defaults: { ease: "power2.out" },
      onComplete: () => dismissRef.current(),
    });
    timelineRef.current = tl;

    tl.to(logo, {
      autoAlpha: 1,
      y: 0,
      scale: 1,
      duration: 0.7,
      ease: "expo.out",
    })
      .to({}, { duration: 0.35 })
      .to(logo, {
        autoAlpha: 0,
        y: -8,
        duration: 0.4,
        ease: "power2.in",
      })
      .to(
        root,
        {
          autoAlpha: 0,
          duration: 0.5,
          ease: "power2.inOut",
        },
        "-=0.1",
      );

    return () => {
      // Only unlock if we never dismissed (strict unmount mid-flight)
      if (!dismissedRef.current) {
        tl.kill();
        restoreScroll();
      }
    };
    // Empty deps: run once on mount. startedRef is the init guard.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (hidden) return null;

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[200] flex items-center justify-center bg-background"
      role="presentation"
      aria-busy={!dismissedRef.current}
    >
      <div ref={logoRef} className="flex flex-col items-center opacity-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/logo.png"
          alt="Sell Crafto"
          width={220}
          height={64}
          className="h-14 w-auto max-w-[min(70vw,220px)] object-contain md:h-16"
          draggable={false}
        />
      </div>
    </div>
  );
}
