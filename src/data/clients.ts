/**
 * Client store logos — Clients wall + logo marquee.
 * Swap paths / names when real store logos land.
 */
export const CLIENT_LOGOS = [
  { src: "/logo-1.svg", name: "Nova" },
  { src: "/logo-2.svg", name: "Apex" },
  { src: "/logo-3.svg", name: "Lumen" },
  { src: "/logo-4.svg", name: "Orbit" },
  { src: "/logo-5.svg", name: "Halcyon" },
  { src: "/logo-6.svg", name: "Verve" },
] as const;

export const CLIENT_LOGO_PATHS = CLIENT_LOGOS.map((l) => l.src);
