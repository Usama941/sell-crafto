/** Shared scroll remapping for the hero timeline */

export function clamp01(v: number) {
  return Math.min(1, Math.max(0, v));
}

export function smoothstep(t: number) {
  const x = clamp01(t);
  return x * x * (3 - 2 * x);
}

/** Ease-out cubic — premium, no bounce */
export function easeOutCubic(t: number) {
  const x = clamp01(t);
  return 1 - Math.pow(1 - x, 3);
}

/**
 * Per-item rise amount for the 35–80% window, with stagger.
 * Returns 0..1 how far this item has risen toward its target.
 */
export function itemRiseT(
  progress: number,
  index: number,
  count: number,
  windowStart = 0.35,
  windowEnd = 0.8,
) {
  const staggerSpan = 0.14;
  const start =
    windowStart + (index / Math.max(1, count - 1)) * staggerSpan;
  const end = windowEnd;
  return easeOutCubic((progress - start) / Math.max(0.001, end - start));
}

export function floatAmount(progress: number, floatStart = 0.8) {
  return smoothstep((progress - floatStart) / 0.2);
}
