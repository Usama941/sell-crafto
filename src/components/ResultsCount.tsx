"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import RevealHeading from "@/components/interactions/RevealHeading";
import { usePrefersReducedMotion } from "@/hooks/useMotionPreference";
import type { Stat } from "@/lib/types";

gsap.registerPlugin(ScrollTrigger);

type ResultsCountProps = {
  eyebrow: string;
  heading: string;
  subheading?: string;
  stats: Stat[];
};

function formatCore(stat: Stat, current: number) {
  const decimals = stat.decimals ?? 0;
  const num = current.toFixed(decimals);
  return `${stat.prefix ?? ""}${num}${stat.magnitude ?? ""}`;
}

export default function ResultsCount({
  eyebrow,
  heading,
  subheading,
  stats,
}: ResultsCountProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const coreRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    if (reduced) {
      coreRefs.current.forEach((el, i) => {
        const stat = stats[i];
        if (el && stat) el.textContent = formatCore(stat, stat.value);
      });
      return;
    }

    const ctx = gsap.context(() => {
      coreRefs.current.forEach((el, i) => {
        if (!el) return;
        const stat = stats[i];
        if (!stat) return;
        const proxy = { val: 0 };

        gsap.fromTo(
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
      });
    }, section);

    return () => ctx.revert();
  }, [reduced, stats]);

  return (
    <section
      id="results"
      ref={sectionRef}
      className="section-padding border-t border-edge"
    >
      <div className="content-width">
        <div className="mb-12 md:mb-16">
          {eyebrow ? (
            <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-violet">
              {eyebrow}
            </p>
          ) : null}
          <RevealHeading className="font-display text-3xl tracking-display text-foreground sm:text-4xl md:text-5xl">
            {heading}
          </RevealHeading>
          {subheading ? (
            <p className="mt-4 max-w-2xl text-base text-muted md:text-lg">
              {subheading}
            </p>
          ) : null}
        </div>

        <div className="grid gap-14 sm:grid-cols-3 sm:gap-10 lg:gap-16">
          {stats.map((stat, i) => (
            <div key={stat.id || `${stat.label}-${i}`} className="text-center sm:text-left">
              <p className="font-display text-5xl tracking-display md:text-6xl lg:text-7xl">
                <span
                  ref={(node) => {
                    coreRefs.current[i] = node;
                  }}
                  className="text-signature-gradient"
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
