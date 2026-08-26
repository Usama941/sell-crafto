"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { HERO_RISE_SERVICES } from "@/data/heroServices";
import { useHeroScroll } from "@/components/hero/HeroScrollContext";
import { clamp01, easeOutCubic, itemRiseT } from "@/components/hero/scrollMath";

type HeroFallbackProps = {
  /** When true, jump to fully open / risen state (reduced motion) */
  staticOpen?: boolean;
};

/** Ascending chart: uniform width, even gaps, purple → amber across the set. */
const BAR_HEIGHTS = ["34%", "50%", "66%", "82%", "100%"];
const BAR_COLORS = [
  "#7C3AED",
  "#8B5CF6",
  "#A78BFA",
  "#F59E0B",
  "#FBBF24",
];

/**
 * One chip per row in a gentle right-side arc. Rows are far enough apart
 * that chips can never collide, whatever the viewport.
 */
const CHIP_COUNT = 6;
const CHIP_ARC = Array.from({ length: CHIP_COUNT }, (_, i) => {
  const t = i / (CHIP_COUNT - 1);
  return {
    // Bottom row first so the arc fills upward as items rise
    bottom: `${4 + t * 78}%`,
    right: `${2 + Math.sin(t * Math.PI) * 14}%`,
  };
});

/**
 * Lightweight 2D hero: kraft box with hinged flaps + rising growth motif.
 * Driven by the same scroll progress as the 3D scene.
 */
export default function HeroFallback({ staticOpen = false }: HeroFallbackProps) {
  const { progress, progressRef } = useHeroScroll();
  const rootRef = useRef<HTMLDivElement>(null);
  const flapL = useRef<HTMLDivElement>(null);
  const flapR = useRef<HTMLDivElement>(null);
  const flapT = useRef<HTMLDivElement>(null);
  const flapB = useRef<HTMLDivElement>(null);
  const motifRef = useRef<HTMLDivElement>(null);
  const logosRef = useRef<HTMLDivElement>(null);
  const arrowRef = useRef<HTMLDivElement>(null);
  const barsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (staticOpen) return;
    const motif = motifRef.current;
    if (!motif) return;

    const tween = gsap.to(motif, {
      y: "-=5",
      duration: 2.8,
      ease: "power1.inOut",
      yoyo: true,
      repeat: -1,
      paused: true,
    });

    const id = window.setInterval(() => {
      if (progressRef.current >= 0.8) tween.play();
      else tween.pause();
    }, 200);

    return () => {
      window.clearInterval(id);
      tween.kill();
    };
  }, [staticOpen, progressRef]);

  useEffect(() => {
    const p = staticOpen ? 1 : progress;

    const flapT_ = clamp01(p / 0.4);
    const flapEased = easeOutCubic(flapT_);
    const flapDeg = flapEased * 155;

    if (flapT.current)
      flapT.current.style.transform = `rotateX(${-flapDeg}deg)`;
    if (flapB.current)
      flapB.current.style.transform = `rotateX(${flapDeg}deg)`;
    if (flapL.current)
      flapL.current.style.transform = `rotateY(${flapDeg}deg)`;
    if (flapR.current)
      flapR.current.style.transform = `rotateY(${-flapDeg}deg)`;

    const items = [
      ...(barsRef.current
        ? Array.from(barsRef.current.children)
        : []),
      arrowRef.current,
      ...(logosRef.current
        ? Array.from(logosRef.current.children)
        : []),
    ].filter(Boolean) as HTMLElement[];

    items.forEach((el, i) => {
      const t = staticOpen ? 1 : itemRiseT(p, i, items.length);
      const y = (1 - t) * 40;
      const scale = 0.4 + t * 0.6;
      el.style.opacity = String(t);
      el.style.transform = `translateY(${y}px) scale(${scale})`;
    });

    if (rootRef.current) {
      const rot = -6 + p * 8;
      rootRef.current.style.transform = `rotate(${rot}deg)`;
    }
  }, [progress, staticOpen]);

  return (
    <div className="relative flex h-full w-full items-center justify-end overflow-hidden bg-background pr-[36%] md:pr-[34%]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_50%,rgba(59,15,145,0.14)_0%,transparent_55%)] dark:bg-[radial-gradient(ellipse_at_70%_50%,rgba(59,15,145,0.22)_0%,transparent_55%)]" />

      <div
        ref={rootRef}
        className="relative will-change-transform"
        style={{
          width: "min(58vw, 360px)",
          aspectRatio: "4 / 3",
          perspective: "900px",
          transformStyle: "preserve-3d",
        }}
      >
        <div
          className="absolute inset-[18%_12%_8%_12%] overflow-hidden rounded-sm"
          style={{
            background: "linear-gradient(145deg, #D4B896, #C8A97E 45%, #B8956A)",
            boxShadow: "0 24px 48px rgba(0,0,0,0.35)",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/hero-box.svg"
            alt=""
            width={640}
            height={480}
            className="h-full w-full object-cover opacity-90"
            draggable={false}
          />
        </div>

        <div
          ref={flapT}
          className="absolute left-[12%] right-[12%] top-[18%] origin-top rounded-sm will-change-transform"
          style={{
            height: "16%",
            background: "linear-gradient(180deg, #D4B896, #C8A97E)",
            transformStyle: "preserve-3d",
            backfaceVisibility: "hidden",
          }}
        />
        <div
          ref={flapB}
          className="absolute left-[12%] right-[12%] top-[18%] origin-bottom rounded-sm will-change-transform"
          style={{
            height: "16%",
            marginTop: "16%",
            background: "linear-gradient(0deg, #B8956A, #C8A97E)",
            transformStyle: "preserve-3d",
            backfaceVisibility: "hidden",
          }}
        />
        <div
          ref={flapL}
          className="absolute left-[12%] top-[18%] origin-left rounded-sm will-change-transform"
          style={{
            width: "18%",
            height: "32%",
            background: "linear-gradient(90deg, #B8956A, #C8A97E)",
            transformStyle: "preserve-3d",
            backfaceVisibility: "hidden",
          }}
        />
        <div
          ref={flapR}
          className="absolute right-[12%] top-[18%] origin-right rounded-sm will-change-transform"
          style={{
            width: "18%",
            height: "32%",
            background: "linear-gradient(270deg, #B8956A, #C8A97E)",
            transformStyle: "preserve-3d",
            backfaceVisibility: "hidden",
          }}
        />

        {/* Rising motif — out of the box, capped under the header */}
        <div
          ref={motifRef}
          className="absolute inset-x-[6%] bottom-[8%] top-[14%] max-h-[62%]"
        >
          {/* Soft contact shade under the chart */}
          <div
            className="pointer-events-none absolute bottom-[40%] left-[28%] h-3 w-28 -translate-x-1/2 rounded-[50%]"
            style={{
              background:
                "radial-gradient(ellipse at center, rgba(11,11,20,0.28) 0%, rgba(11,11,20,0) 70%)",
            }}
          />

          <div
            ref={barsRef}
            className="absolute bottom-[42%] left-[28%] flex -translate-x-1/2 items-end gap-2"
            style={{ height: 64 }}
            aria-hidden
          >
            {BAR_HEIGHTS.map((h, i) => (
              <div
                key={i}
                className="w-3.5 rounded-[4px] will-change-transform"
                style={{
                  height: h,
                  background: `linear-gradient(180deg, ${BAR_COLORS[i]} 0%, ${BAR_COLORS[i]} 62%, color-mix(in srgb, ${BAR_COLORS[i]} 78%, black) 100%)`,
                  boxShadow:
                    "0 3px 8px rgba(11,11,20,0.22), inset 0 1px 0 rgba(255,255,255,0.35)",
                  opacity: 0,
                }}
              />
            ))}
          </div>

          {/* Arrow starting just above the tallest bar, climbing up-right */}
          <div
            ref={arrowRef}
            className="absolute left-[46%] top-[-14%] -translate-x-1/2 will-change-transform"
            style={{
              opacity: 0,
              filter: "drop-shadow(0 8px 12px rgba(194,65,12,0.32))",
            }}
            aria-hidden
          >
            <svg
              width="42"
              height="56"
              viewBox="0 0 56 72"
              fill="none"
              style={{
                transform: "rotate(28deg)",
                transformOrigin: "center bottom",
              }}
            >
              <defs>
                <linearGradient id="heroArrowFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FB923C" />
                  <stop offset="100%" stopColor="#EA580C" />
                </linearGradient>
              </defs>
              <path
                d="M28 4L48 30H36V64a6 6 0 0 1-16 0V30H8L28 4Z"
                fill="url(#heroArrowFill)"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* Service chips — one per row so they can never overlap */}
      <div
        ref={logosRef}
        className="pointer-events-none absolute inset-y-[8%] right-[2%] w-[32%] min-w-[7rem] max-w-[11rem]"
      >
        {HERO_RISE_SERVICES.map((label, i) => {
          const pos = CHIP_ARC[i] ?? CHIP_ARC[0];
          return (
            <div
              key={label}
              className="absolute w-full will-change-transform"
              style={{ bottom: pos.bottom, right: pos.right, opacity: 0 }}
            >
              <div className="rounded-xl bg-white px-2.5 py-1.5 shadow-[0_8px_20px_rgba(11,11,20,0.13)] ring-1 ring-black/[0.07] dark:bg-[#1A1628] dark:shadow-[0_8px_22px_rgba(0,0,0,0.5)] dark:ring-white/10">
                <span className="block text-center font-display text-[10px] font-bold leading-tight tracking-tight text-[#0B0B14] dark:text-[#F6F4FF]">
                  {label}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
