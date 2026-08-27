"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import TiltCard from "@/components/interactions/TiltCard";
import RevealHeading from "@/components/interactions/RevealHeading";
import { usePrefersReducedMotion } from "@/hooks/useMotionPreference";
import { scrollReveal } from "@/lib/scrollTriggerSafe";
import type { CaseStudy } from "@/data/caseStudies";

gsap.registerPlugin(ScrollTrigger);

type WorkGridProps = {
  studies: CaseStudy[];
  eyebrow: string;
  heading: string;
  subheading?: string;
};

export default function WorkGrid({
  studies,
  eyebrow,
  heading,
  subheading,
}: WorkGridProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<(HTMLLIElement | null)[]>([]);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const cards = cardsRef.current.filter(Boolean) as HTMLLIElement[];
    if (!cards.length) return;

    if (reduced) {
      gsap.set(cards, { autoAlpha: 1, y: 0 });
      return;
    }

    const ctx = gsap.context(() => {
      scrollReveal(cards, {
        trigger: section,
        start: "top 80%",
        y: 36,
        duration: 0.9,
        stagger: 0.12,
        ease: "power2.out",
      });
    }, section);

    return () => ctx.revert();
  }, [reduced, studies]);

  return (
    <section
      id="work"
      ref={sectionRef}
      className="section-padding relative border-t border-edge"
    >
      <div className="content-width">
        <div className="mb-16 max-w-xl md:mb-24">
          {eyebrow ? (
            <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-violet">
              {eyebrow}
            </p>
          ) : null}
          <RevealHeading className="font-display text-3xl tracking-display text-foreground sm:text-4xl md:text-5xl">
            {heading}
          </RevealHeading>
          {subheading ? (
            <p className="mt-4 text-base text-muted md:text-lg">{subheading}</p>
          ) : null}
        </div>

        <ul className="grid grid-cols-1 gap-x-10 gap-y-16 md:grid-cols-2 md:gap-y-20">
          {studies.map((study, i) => (
            <li
              key={study.slug}
              ref={(node) => {
                cardsRef.current[i] = node;
              }}
              className="st-reveal"
            >
              <TiltCard>
                <Link href={`/work/${study.slug}`} className="block">
                  <article>
                    <div className="relative mb-6 aspect-[4/3] overflow-hidden bg-background">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={study.cover}
                        alt=""
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover/card:scale-[1.04]"
                      />

                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover/card:opacity-90 dark:from-background/50" />

                      <span className="absolute right-4 top-4 translate-y-1 rounded-sm bg-orange px-2.5 py-1 font-display text-xs font-semibold tracking-display text-ink opacity-0 transition-all duration-500 ease-out group-hover/card:translate-y-0 group-hover/card:opacity-100">
                        {study.badge}
                      </span>
                    </div>

                    <h3 className="font-display text-xl tracking-display text-foreground/70 transition-colors duration-500 group-hover/card:text-foreground md:text-2xl">
                      <span className="inline-block translate-y-1 opacity-80 transition-all duration-500 ease-out group-hover/card:translate-y-0 group-hover/card:opacity-100">
                        {study.name}
                      </span>
                    </h3>

                    <p className="mt-2 text-sm text-muted md:text-base">
                      {study.category} · {study.summary}
                    </p>
                  </article>
                </Link>
              </TiltCard>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
