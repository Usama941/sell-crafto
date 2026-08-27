export const SECTION_SLUGS = [
  "hero",
  "services",
  "results",
  "work",
  "clients",
  "contact",
] as const;

export type SectionSlug = (typeof SECTION_SLUGS)[number];

export type SectionCopy = {
  slug: string;
  eyebrow: string;
  heading: string;
  subheading: string;
};

export const SECTION_LABELS: Record<SectionSlug, string> = {
  hero: "Hero / Intro",
  services: "Services",
  results: "Results",
  work: "Work",
  clients: "Clients",
  contact: "Contact",
};

export const FALLBACK_SECTIONS: Record<SectionSlug, SectionCopy> = {
  hero: {
    slug: "hero",
    eyebrow: "Sell Crafto grows your brand",
    heading: "We grow Amazon brands.",
    subheading:
      "Listings that convert. Ads that scale. Creative that compounds — all rising out of one growth engine.",
  },
  services: {
    slug: "services",
    eyebrow: "Services",
    heading: "Everything to grow on Amazon",
    subheading: "",
  },
  results: {
    slug: "results",
    eyebrow: "Results",
    heading: "Proof in the numbers",
    subheading: "",
  },
  work: {
    slug: "work",
    eyebrow: "Work",
    heading: "Selected results",
    subheading: "",
  },
  clients: {
    slug: "clients",
    eyebrow: "Clients",
    heading: "Brands we grow with",
    subheading: "",
  },
  contact: {
    slug: "contact",
    eyebrow: "Contact",
    heading: "Let's grow your store",
    subheading: "Tell us about your store and we'll reply within one business day.",
  },
};

export function isSectionSlug(value: string): value is SectionSlug {
  return (SECTION_SLUGS as readonly string[]).includes(value);
}
