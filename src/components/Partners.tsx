"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import RevealHeading from "@/components/interactions/RevealHeading";
import { useLenis } from "@/components/SmoothScrollProvider";
import { usePrefersReducedMotion } from "@/hooks/useMotionPreference";
import { CLIENT_LOGOS } from "@/data/clients";
import type { LogoItem } from "@/lib/site";

const MASK =
  "linear-gradient(to right, transparent, black 8%, black 92%, transparent)";

type LenisScrollPayload = {
  velocity?: number;
};

type PartnersProps = {
  logos?: LogoItem[];
};

function LogoCard({ name, src }: { name: string; src: string }) {
  return (
    <div
      className="group mx-4 flex h-24 w-44 shrink-0 items-center justify-center rounded-xl border border-edge bg-surface transition-transform duration-500 ease-out hover:-translate-y-[6px] hover:scale-[1.04]"
      data-cursor="hover"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={name}
        className="max-h-10 w-auto max-w-[7.5rem] object-contain opacity-50 grayscale transition-all duration-500 ease-out group-hover:opacity-100 group-hover:grayscale-0"
        draggable={false}
      />
    </div>
  );
}

export default function Partners({ logos }: PartnersProps) {
  const items: LogoItem[] =
    logos && logos.length
      ? logos
      : CLIENT_LOGOS.map((logo) => ({ name: logo.name, src: logo.src }));
  const loop = [...items, ...items];
  const reduced = usePrefersReducedMotion();
  const lenis = useLenis();
  const row1Ref = useRef<HTMLDivElement>(null);
  const row2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reduced) return;

    const row1 = row1Ref.current;
    const row2 = row2Ref.current;
    if (!row1 || !row2) return;

    const tl1 = gsap.fromTo(
      row1,
      { xPercent: 0 },
      { xPercent: -50, duration: 30, ease: "none", repeat: -1 },
    );
    // Opposite direction, same 50% travel — -50 → 0 loops seamlessly (rightward).
    const tl2 = gsap.fromTo(
      row2,
      { xPercent: -50 },
      { xPercent: 0, duration: 30, ease: "none", repeat: -1 },
    );

    const applyVelocity = (velocity: number) => {
      const scale = gsap.utils.clamp(0.2, 4, 1 + Math.abs(velocity) * 0.12);
      tl1.timeScale(scale);
      tl2.timeScale(scale);
      const skew = gsap.utils.clamp(-12, 12, velocity * 1.15);
      gsap.to([row1, row2], {
        skewX: skew,
        duration: 0.35,
        ease: "power2.out",
        overwrite: "auto",
      });
    };

    const onScroll = (payload: LenisScrollPayload) => {
      applyVelocity(payload?.velocity ?? 0);
    };

    if (lenis) {
      lenis.on("scroll", onScroll);
    }

    return () => {
      if (lenis) {
        lenis.off("scroll", onScroll);
      }
      tl1.kill();
      tl2.kill();
      gsap.killTweensOf([row1, row2]);
    };
  }, [reduced, lenis]);

  return (
    <section
      id="partners"
      className="section-padding relative overflow-hidden border-t border-edge"
    >
      <div className="content-width">
        <p className="mb-10 text-sm font-medium uppercase tracking-[0.2em] text-violet">
          Partners
        </p>
        <RevealHeading className="font-display text-3xl tracking-display text-foreground sm:text-4xl md:text-5xl">
          Brands that grow with us
        </RevealHeading>
      </div>

      {reduced ? (
        <ul className="content-width mt-12 grid grid-cols-2 justify-items-center gap-4 sm:grid-cols-3 md:grid-cols-5">
          {items.map((partner) => (
            <li key={`${partner.name}-${partner.src}`}>
              <LogoCard name={partner.name} src={partner.src} />
            </li>
          ))}
        </ul>
      ) : (
        <div
          className="relative mt-12 -mx-6 md:-mx-10"
          style={{
            perspective: "1200px",
            maskImage: MASK,
            WebkitMaskImage: MASK,
          }}
        >
          <div className="flex flex-col gap-6" style={{ transform: "rotateX(8deg)" }}>
            <div className="overflow-hidden">
              <div ref={row1Ref} className="flex w-max will-change-transform">
                {loop.map((partner, i) => (
                  <LogoCard
                    key={`r1-${partner.name}-${i}`}
                    name={partner.name}
                    src={partner.src}
                  />
                ))}
              </div>
            </div>
            <div className="overflow-hidden">
              <div ref={row2Ref} className="flex w-max will-change-transform">
                {loop.map((partner, i) => (
                  <LogoCard
                    key={`r2-${partner.name}-${i}`}
                    name={partner.name}
                    src={partner.src}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
