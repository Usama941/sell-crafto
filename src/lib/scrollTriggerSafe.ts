import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/** Debounced global refresh — call after pin, fonts, or canvas mount */
export function refreshScrollTriggers(delayMs = 0) {
  const run = () => {
    ScrollTrigger.refresh();
    // Safety: any reveal already past its start → snap to end state
    ScrollTrigger.getAll().forEach((st) => {
      if (!st.animation) return;
      try {
        if (st.progress > 0 || st.scroll() >= st.start) {
          st.animation.progress(1);
        }
      } catch {
        /* ignore killed triggers */
      }
    });
  };

  if (delayMs <= 0) {
    requestAnimationFrame(run);
    return;
  }
  window.setTimeout(() => requestAnimationFrame(run), delayMs);
}

type RevealOpts = {
  trigger?: Element | string;
  start?: string;
  y?: number;
  duration?: number;
  stagger?: number;
  ease?: string;
};

/**
 * Safe scroll reveal. Hides with set, animates with to + ScrollTrigger.
 * onRefresh snaps visible if the start has already been passed.
 */
export function scrollReveal(
  targets: gsap.TweenTarget,
  opts: RevealOpts = {},
) {
  const {
    trigger,
    start = "top 82%",
    y = 32,
    duration = 0.9,
    stagger = 0,
    ease = "power2.out",
  } = opts;

  const els = gsap.utils.toArray<HTMLElement>(targets);
  if (!els.length) return;

  gsap.set(els, { autoAlpha: 0, y });

  return gsap.to(els, {
    autoAlpha: 1,
    y: 0,
    duration,
    ease,
    stagger,
    overwrite: "auto",
    scrollTrigger: {
      trigger: trigger ?? els[0],
      start,
      toggleActions: "play none none reverse",
      invalidateOnRefresh: true,
      onRefresh(self) {
        if (self.progress > 0 || self.scroll() >= self.start) {
          gsap.set(els, { autoAlpha: 1, y: 0 });
          self.animation?.progress(1);
        }
      },
    },
  });
}

/** Wait for document fonts, then refresh ST */
export function refreshAfterFonts() {
  const done = () => refreshScrollTriggers(50);
  if (typeof document !== "undefined" && "fonts" in document) {
    document.fonts.ready.then(done).catch(done);
  } else {
    done();
  }
}
