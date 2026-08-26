"use client";

import { useEffect, useRef, useState } from "react";
import { CLIENT_LOGOS } from "@/data/clients";
import { usePrefersReducedMotion } from "@/hooks/useMotionPreference";
import type { LogoItem } from "@/lib/site";

/**
 * Infinite logo marquee — CSS-driven for smoothness, pauses on hover.
 */
type LogoMarqueeProps = {
  logos?: LogoItem[];
};

export default function LogoMarquee({ logos }: LogoMarqueeProps) {
  const reduced = usePrefersReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);

  const items: LogoItem[] =
    logos && logos.length
      ? logos
      : CLIENT_LOGOS.map((logo) => ({ name: logo.name, src: logo.src }));
  const loop = [...items, ...items, ...items];

  useEffect(() => {
    if (reduced) return;
    const track = trackRef.current;
    if (!track) return;
    track.style.animationPlayState = paused ? "paused" : "running";
  }, [paused, reduced]);

  return (
    <section
      aria-label="Trusted brands"
      className="relative overflow-hidden border-y border-edge py-10 md:py-12"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <p className="content-width mb-8 px-6 text-center text-xs font-medium uppercase tracking-[0.22em] text-muted md:px-10">
        Trusted by 300+ Amazon brands
      </p>

      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-background to-transparent md:w-28" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-background to-transparent md:w-28" />

        <div
          ref={trackRef}
          className={`flex w-max max-w-none items-center gap-12 md:gap-16 ${
            reduced ? "" : "marquee-track"
          }`}
        >
          {loop.map((logo, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={`${logo.src}-${i}`}
              src={logo.src}
              alt={logo.name}
              width={120}
              height={40}
              className="h-7 w-auto max-w-[7rem] shrink-0 object-contain opacity-45 grayscale transition-opacity duration-300 hover:opacity-90 hover:grayscale-0 md:h-8 md:max-w-[8.5rem]"
              draggable={false}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
