"use client";

import { useHeroScroll } from "@/components/hero/HeroScrollContext";
import { clamp01, easeOutCubic } from "@/components/hero/scrollMath";
import MagneticButton from "@/components/interactions/MagneticButton";

type HeroOverlayProps = {
  forceVisible?: boolean;
  eyebrow: string;
  heading: string;
  subheading: string;
};

export default function HeroOverlay({
  forceVisible = false,
  eyebrow,
  heading,
  subheading,
}: HeroOverlayProps) {
  const { progress } = useHeroScroll();

  // Only supporting copy + CTA animate in as the box opens
  const raw = forceVisible ? 1 : clamp01((progress - 0.38) / 0.27);
  const detailOpacity = easeOutCubic(raw);
  const detailY = (1 - detailOpacity) * 18;

  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 top-[var(--header-h)] z-10 flex items-center">
      <div className="content-width w-full px-6 md:px-10">
        <div className="max-w-md md:max-w-lg">
          {eyebrow ? (
            <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-violet">
              {eyebrow}
            </p>
          ) : null}
          <h1 className="font-display text-4xl font-bold leading-[1.05] tracking-display text-foreground sm:text-5xl md:text-6xl">
            {heading}
          </h1>
          <div
            style={{
              opacity: detailOpacity,
              transform: `translate3d(0, ${detailY}px, 0)`,
            }}
          >
            {subheading ? (
              <p className="mt-5 max-w-sm text-base leading-relaxed text-muted md:text-lg">
                {subheading}
              </p>
            ) : null}
            <MagneticButton
              href="#contact"
              className="pointer-events-auto mt-8 inline-flex rounded-full bg-orange px-7 py-3.5 font-display text-sm font-bold tracking-display text-ink orange-glow md:text-base"
              style={{
                pointerEvents: detailOpacity > 0.4 ? "auto" : "none",
              }}
            >
              Grow my store
            </MagneticButton>
          </div>
        </div>
      </div>
    </div>
  );
}
