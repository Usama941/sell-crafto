"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  HeroScrollProvider,
  useHeroScroll,
} from "@/components/hero/HeroScrollContext";
import HeroOverlay from "@/components/hero/HeroOverlay";
import HeroFallback from "@/components/hero/HeroFallback";
import {
  useHeroCapability,
  useNearViewport,
} from "@/components/hero/useHeroCapability";
import { usePageIntro } from "@/components/PageIntro";
import { refreshScrollTriggers, refreshAfterFonts } from "@/lib/scrollTriggerSafe";

gsap.registerPlugin(ScrollTrigger);

const HeroCanvas = dynamic(() => import("@/components/hero/HeroCanvas"), {
  ssr: false,
  loading: () => (
    <div
      className="flex h-full w-full items-center justify-center bg-background"
      aria-hidden
    >
      <div className="h-16 w-16 animate-pulse rounded-sm bg-[#C8A97E]/30" />
    </div>
  ),
});

type HeroCopy = {
  eyebrow: string;
  heading: string;
  subheading: string;
};

function HeroPinned({ eyebrow, heading, subheading }: HeroCopy) {
  const sectionRef = useRef<HTMLElement>(null);
  const { setProgress } = useHeroScroll();
  const { mode, ready } = useHeroCapability();
  const { introDone } = usePageIntro();
  const near = useNearViewport(sectionRef, "280px 0px");
  const [mount3d, setMount3d] = useState(false);

  // Only mount Three.js when intro is done + capable + near viewport
  useEffect(() => {
    if (!introDone) return;
    if (mode === "full3d" && near) setMount3d(true);
  }, [introDone, mode, near]);

  // After 3D canvas mounts, re-measure all triggers (pin spacer + layout)
  useEffect(() => {
    if (!mount3d) return;
    refreshScrollTriggers(100);
    refreshScrollTriggers(400);
  }, [mount3d]);

  // Reduced motion: no pin, show finished state
  useEffect(() => {
    if (!introDone || !ready) return;
    if (mode !== "static") return;
    setProgress(1);
    refreshScrollTriggers(50);
  }, [introDone, mode, ready, setProgress]);

  // Pin + scrub — then refresh so below-fold reveals get correct start positions
  useEffect(() => {
    if (!introDone || !ready || mode === "static") return;
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "+=200%",
        pin: true,
        scrub: 0.65,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        fastScrollEnd: true,
        onUpdate: (self) => {
          setProgress(self.progress);
        },
        onRefresh: () => {
          // Keep progress in sync after remasure
        },
      });
    }, section);

    // Immediate + delayed refreshes (fonts / pin spacer / canvas)
    refreshScrollTriggers(0);
    const t1 = window.setTimeout(() => refreshScrollTriggers(0), 120);
    const t2 = window.setTimeout(() => refreshAfterFonts(), 200);
    const t3 = window.setTimeout(() => refreshScrollTriggers(0), 600);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      ctx.revert();
      setProgress(0);
    };
  }, [introDone, mode, ready, setProgress]);

  const use3d = mode === "full3d" && mount3d;
  const useStatic = mode === "static";
  const showFallback = mode === "lite2d" || useStatic;
  const show3dPlaceholder = mode === "full3d" && !mount3d;

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative box-border h-[100svh] min-h-[100svh] w-full overflow-hidden bg-background"
      aria-label="Hero"
      data-hero-mode={mode}
    >
      {/* Usable hero area starts below the fixed header stack */}
      <div className="absolute inset-x-0 bottom-0 top-[var(--header-h)] z-0">
        {!introDone ? (
          <div className="h-full w-full bg-background" aria-hidden />
        ) : use3d ? (
          <HeroCanvas />
        ) : showFallback ? (
          <HeroFallback staticOpen={useStatic} />
        ) : show3dPlaceholder ? (
          <div
            className="flex h-full w-full items-center justify-center bg-background"
            aria-hidden
          >
            <div className="h-16 w-16 animate-pulse rounded-sm bg-[#C8A97E]/30" />
          </div>
        ) : null}
      </div>

      {introDone && (
        <>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 top-[var(--header-h)] hero-signature-glow" />
          <HeroOverlay
            forceVisible={useStatic}
            eyebrow={eyebrow}
            heading={heading}
            subheading={subheading}
          />
        </>
      )}
    </section>
  );
}

export default function Hero({ eyebrow, heading, subheading }: HeroCopy) {
  return (
    <HeroScrollProvider>
      <HeroPinned
        eyebrow={eyebrow}
        heading={heading}
        subheading={subheading}
      />
    </HeroScrollProvider>
  );
}
