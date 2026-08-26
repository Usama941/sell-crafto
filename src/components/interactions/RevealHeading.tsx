"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePrefersReducedMotion } from "@/hooks/useMotionPreference";

gsap.registerPlugin(ScrollTrigger);

type RevealHeadingProps = {
  as?: "h1" | "h2" | "h3";
  children: string;
  className?: string;
};

/**
 * Word-by-word mask reveal. Never stuck hidden — snaps open on refresh if past.
 */
export default function RevealHeading({
  as: Tag = "h2",
  children,
  className = "",
}: RevealHeadingProps) {
  const ref = useRef<HTMLHeadingElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;

    const words = el.querySelectorAll<HTMLElement>("[data-word]");
    if (!words.length) return;

    const ctx = gsap.context(() => {
      gsap.set(words, { yPercent: 110 });
      gsap.to(words, {
        yPercent: 0,
        duration: 0.85,
        ease: "expo.out",
        stagger: 0.045,
        overwrite: "auto",
        scrollTrigger: {
          trigger: el,
          start: "top 85%",
          toggleActions: "play none none reverse",
          invalidateOnRefresh: true,
          onRefresh(self) {
            if (self.progress > 0 || self.scroll() >= self.start) {
              gsap.set(words, { yPercent: 0 });
              self.animation?.progress(1);
            }
          },
        },
      });
    }, el);

    return () => ctx.revert();
  }, [children, reduced]);

  if (reduced) {
    return <Tag className={className}>{children}</Tag>;
  }

  const parts = children.split(/(\s+)/);

  return (
    <Tag ref={ref} className={`${className} st-reveal-heading`}>
      {parts.map((part, i) => {
        if (/^\s+$/.test(part)) {
          return <span key={i}>{part}</span>;
        }
        return (
          <span key={i} className="inline-block overflow-hidden align-bottom">
            <span data-word className="inline-block will-change-transform">
              {part}
            </span>
          </span>
        );
      })}
    </Tag>
  );
}

export function RevealBlock({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { autoAlpha: 0, y: 28 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.9,
          ease: "power2.out",
          immediateRender: false,
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            toggleActions: "play none none reverse",
            invalidateOnRefresh: true,
            onRefresh(self) {
              if (self.progress > 0 || self.scroll() >= self.start) {
                gsap.set(el, { autoAlpha: 1, y: 0 });
                self.animation?.progress(1);
              }
            },
          },
        },
      );
    }, el);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <div ref={ref} className={`st-reveal ${className}`}>
      {children}
    </div>
  );
}
