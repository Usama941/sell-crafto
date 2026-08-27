import type { Stat } from "@/lib/types";

export const FALLBACK_STATS: Stat[] = [
  {
    id: "fallback-sales-lift",
    label: "avg sales lift",
    value: 3.4,
    decimals: 1,
    prefix: "",
    magnitude: "",
    unit: "x",
    sort_order: 1,
  },
  {
    id: "fallback-reviews",
    label: "reviews driven",
    value: 10,
    decimals: 0,
    prefix: "",
    magnitude: "k",
    unit: "+",
    sort_order: 2,
  },
  {
    id: "fallback-ad-spend",
    label: "ad spend managed",
    value: 2,
    decimals: 0,
    prefix: "$",
    magnitude: "M",
    unit: "+",
    sort_order: 3,
  },
];

export const FALLBACK_RESULTS_SECTION = {
  eyebrow: "Results",
  heading: "Proof in the numbers",
};
