import type { Service } from "@/lib/types";

/**
 * Seed services shown on the public site if the `services` table is empty.
 */
export const FALLBACK_SERVICES: Service[] = [
  {
    id: "fallback-product-listing-optimization",
    slug: "product-listing-optimization",
    title: "Product Listing Optimization",
    summary: "Full-funnel listing rebuilds that turn browsers into buyers.",
    highlight:
      "Titles, images, A+ content and keywords engineered to convert",
    body: [
      "Full-funnel listing rebuilds that turn browsers into buyers.",
      "Titles, images, A+ content and keywords engineered to convert.",
    ],
    cover_url: null,
    sort_order: 1,
    is_published: true,
  },
  {
    id: "fallback-sales-growth",
    slug: "sales-growth",
    title: "Sales Growth",
    summary: "Rank, velocity, and revenue strategies across your catalog.",
    highlight: null,
    body: ["Rank, velocity, and revenue strategies across your catalog."],
    cover_url: null,
    sort_order: 2,
    is_published: true,
  },
  {
    id: "fallback-review-generation",
    slug: "review-generation",
    title: "Review Generation",
    summary: "Compliant systems that build trust and outpace competitors.",
    highlight: null,
    body: ["Compliant systems that build trust and outpace competitors."],
    cover_url: null,
    sort_order: 3,
    is_published: true,
  },
  {
    id: "fallback-amazon-ppc-ads",
    slug: "amazon-ppc-ads",
    title: "Amazon PPC / Ads",
    summary: "Sponsored campaigns structured, tested, and scaled for ROAS.",
    highlight: null,
    body: ["Sponsored campaigns structured, tested, and scaled for ROAS."],
    cover_url: null,
    sort_order: 4,
    is_published: true,
  },
  {
    id: "fallback-creative-design",
    slug: "creative-design",
    title: "Creative & Design",
    summary: "Main images and storefront creative that stop the scroll.",
    highlight: null,
    body: ["Main images and storefront creative that stop the scroll."],
    cover_url: null,
    sort_order: 5,
    is_published: true,
  },
  {
    id: "fallback-web-development",
    slug: "web-development",
    title: "Web Development",
    summary: "Brand sites and landing pages beyond the marketplace.",
    highlight: null,
    body: ["Brand sites and landing pages beyond the marketplace."],
    cover_url: null,
    sort_order: 6,
    is_published: true,
  },
];
