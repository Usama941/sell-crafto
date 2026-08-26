"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import RevealHeading from "@/components/interactions/RevealHeading";
import { usePrefersReducedMotion } from "@/hooks/useMotionPreference";

gsap.registerPlugin(ScrollTrigger);

/**
 * Targets (editable):
 * - 3.4x avg sales lift
 * - 10k+ reviews driven
 * - $2M+ ad spend managed
 */
type Stat = {
  value: number;
  decimals?: number;
  prefix?: string;
  magnitude?: string;
  unit: string;
  label: string;
};

const STATS: Stat[] = [
  {
    value: 3.4,
    decimals: 1,
    unit: "x",
    label: "avg sales lift",
  },
  {
    value: 10,
    magnitude: "k",
    unit: "+",
    label: "reviews driven",
  },
  {
    value: 2,
    prefix: "$",
    magnitude: "M",
    unit: "+",
    label: "ad spend managed",
  },
];

function formatCore(stat: Stat, current: number) {
  const decimals = stat.decimals ?? 0;
  const num = current.toFixed(decimals);
  return `${stat.prefix ?? ""}${num}${stat.magnitude ?? ""}`;
}

export default function Results() {
  const sectionRef = useRef<HTMLElement>(null);
  const coreRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    // Reduced motion / safety: show final values immediately
    if (reduced) {
      coreRefs.current.forEach((el, i) => {
        if (el) el.textContent = formatCore(STATS[i], STATS[i].value);
      });
      return;
    }

    const ctx = gsap.context(() => {
      coreRefs.current.forEach((el, i) => {
        if (!el) return;
        const stat = STATS[i];
        const proxy = { val: 0 };

        const tween = gsap.fromTo(
          proxy,
          { val: 0 },
          {
            val: stat.value,
            duration: 1.85,
            ease: "power2.out",
            immediateRender: false,
            onUpdate: () => {
              el.textContent = formatCore(stat, proxy.val);
            },
            onComplete: () => {
              el.textContent = formatCore(stat, stat.value);
            },
            scrollTrigger: {
              trigger: section,
              start: "top 78%",
              toggleActions: "play none none reverse",
              invalidateOnRefresh: true,
              onRefresh(self) {
                if (self.progress > 0 || self.scroll() >= self.start) {
                  proxy.val = stat.value;
                  el.textContent = formatCore(stat, stat.value);
                  self.animation?.progress(1);
                }
              },
            },
          },
        );

        return tween;
      });
    }, section);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      id="results"
      ref={sectionRef}
      className="section-padding border-t border-edge"
    >
      <div className="content-width">
        <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-violet">
          Results
        </p>
        <RevealHeading className="mb-12 font-display text-3xl tracking-display text-foreground sm:text-4xl md:mb-16 md:text-5xl">
          Proof in the numbers
        </RevealHeading>

        <div className="grid gap-14 sm:grid-cols-3 sm:gap-10 lg:gap-16">
          {STATS.map((stat, i) => (
            <div key={stat.label} className="text-center sm:text-left">
              <p className="font-display text-5xl tracking-display md:text-6xl lg:text-7xl">
                <span
                  ref={(node) => {
                    coreRefs.current[i] = node;
                  }}
                  className="text-signature-gradient"
                  // noscript / no-JS: final value in DOM via CSS content fallback not needed —
                  // SSR shows 0 then hydrates; reduced-motion sets finals above
                >
                  {formatCore(stat, reduced ? stat.value : 0)}
                </span>
                <span className="text-orange">{stat.unit}</span>
              </p>
              <p className="mt-4 text-sm uppercase tracking-[0.14em] text-muted md:text-base md:normal-case md:tracking-normal">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
