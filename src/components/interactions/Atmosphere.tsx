"use client";

/**
 * Global film grain + ambient purple glow layer.
 * Pure CSS — GPU-friendly, no scroll listeners.
 */
export default function Atmosphere() {
  return (
    <>
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[1] overflow-hidden"
        style={{ contain: "paint" }}
      >
        <div className="atmosphere-glow absolute left-1/2 top-0 h-[min(70vmax,900px)] w-[min(70vmax,900px)] -translate-x-1/2 rounded-full opacity-40" />
        <div className="atmosphere-glow-secondary absolute bottom-0 left-1/2 h-[min(55vmax,720px)] w-[min(55vmax,720px)] -translate-x-1/2 rounded-full opacity-30" />
      </div>
      <div
        aria-hidden
        className="film-grain pointer-events-none fixed inset-0 z-[90] overflow-hidden"
      />
    </>
  );
}
