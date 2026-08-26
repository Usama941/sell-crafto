"use client";

import {
  useCallback,
  useRef,
  type ReactNode,
  type MouseEvent,
} from "react";
import {
  useIsFinePointer,
  usePrefersReducedMotion,
} from "@/hooks/useMotionPreference";

type TiltCardProps = {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
};

/**
 * Light 3D tilt toward cursor — transform-only, no library.
 */
export default function TiltCard({
  children,
  className = "",
  maxTilt = 7,
}: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const raf = useRef(0);
  const fine = useIsFinePointer();
  const reduced = usePrefersReducedMotion();
  const enabled = fine && !reduced;

  const onMove = useCallback(
    (e: MouseEvent<HTMLDivElement>) => {
      if (!enabled || !ref.current) return;
      const el = ref.current;
      const rect = el.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      const rotY = (px - 0.5) * maxTilt * 2;
      const rotX = (0.5 - py) * maxTilt * 2;

      cancelAnimationFrame(raf.current);
      raf.current = requestAnimationFrame(() => {
        el.style.transform = `perspective(900px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale3d(1.01,1.01,1.01)`;
      });
    },
    [enabled, maxTilt],
  );

  const onLeave = useCallback(() => {
    if (!ref.current) return;
    cancelAnimationFrame(raf.current);
    ref.current.style.transform =
      "perspective(900px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)";
  }, []);

  return (
    <div
      ref={ref}
      data-cursor="hover"
      className={`group/card transform-gpu transition-transform duration-500 ease-out ${className}`}
      style={{ transformStyle: "preserve-3d", willChange: enabled ? "transform" : undefined }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      {children}
    </div>
  );
}
