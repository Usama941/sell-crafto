"use client";

import {
  useRef,
  type AnchorHTMLAttributes,
  type ButtonHTMLAttributes,
  type ReactNode,
} from "react";
import gsap from "gsap";
import {
  useIsFinePointer,
  usePrefersReducedMotion,
} from "@/hooks/useMotionPreference";

type Base = {
  children: ReactNode;
  className?: string;
  strength?: number;
};

type AsLink = Base &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "children" | "className"> & {
    as?: "a";
  };

type AsButton = Base &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children" | "className"> & {
    as: "button";
  };

export default function MagneticButton(props: AsLink | AsButton) {
  const linkRef = useRef<HTMLAnchorElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const fine = useIsFinePointer();
  const reduced = usePrefersReducedMotion();
  const strength = props.strength ?? 0.28;
  const enabled = fine && !reduced;

  const move = (el: HTMLElement | null, e: React.MouseEvent) => {
    if (!enabled || !el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    gsap.to(el, {
      x: x * strength,
      y: y * strength,
      duration: 0.45,
      ease: "power2.out",
    });
  };

  const leave = (el: HTMLElement | null) => {
    if (!el) return;
    gsap.to(el, { x: 0, y: 0, duration: 0.7, ease: "expo.out" });
  };

  if (props.as === "button") {
    const { children, className, ...rest } = props;
    // strip non-DOM props
    delete (rest as { as?: unknown }).as;
    delete (rest as { strength?: unknown }).strength;
    return (
      <button
        type="button"
        ref={btnRef}
        className={className}
        data-cursor="hover"
        data-magnetic=""
        onMouseMove={(e) => move(btnRef.current, e)}
        onMouseLeave={() => leave(btnRef.current)}
        {...rest}
      >
        {children}
      </button>
    );
  }

  const { children, className, ...rest } = props;
  delete (rest as { as?: unknown }).as;
  delete (rest as { strength?: unknown }).strength;
  return (
    <a
      ref={linkRef}
      className={className}
      data-cursor="hover"
      data-magnetic=""
      onMouseMove={(e) => move(linkRef.current, e)}
      onMouseLeave={() => leave(linkRef.current)}
      {...rest}
    >
      {children}
    </a>
  );
}
