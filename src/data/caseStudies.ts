/**
 * Placeholder case-study narratives. Replace with client-approved copy before launch.
 */
export type CaseStudy = {
  slug: string;
  name: string;
  category: string;
  badge: string;
  cover: string;
  summary: string;
  challenge: string[];
  approach: string[];
  results: { label: string; value: string }[];
  quote?: { text: string; author: string };
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "aether-home",
    name: "Aether Home",
    category: "Home & Kitchen",
    badge: "+240%",
    cover: "/work/01.svg",
    summary: "+240% sales in 90 days",
    challenge: [
      "Aether Home had a strong product and a listing that under-sold it. Traffic was expensive, conversion sat below category average, and the main image did not stop the scroll on mobile.",
      "Paid campaigns were mixed into a single auto campaign, so branded, generic, and competitor terms competed for the same budget. Rank stalled even as spend rose.",
    ],
    approach: [
      "We rebuilt the listing from the first image through A+ modules, leading with the benefit shoppers actually search for and packing proof into the stack.",
      "PPC was split by intent. Discovery stayed small; exact match scaled only after conversion lifted. We paired that with a compliant review cadence so social proof kept pace with traffic.",
    ],
    results: [
      { value: "+240%", label: "sales in 90 days" },
      { value: "+64%", label: "listing conversion" },
      { value: "3.2x", label: "ad ROAS" },
    ],
    quote: {
      text: "The listing finally matched the product. Sales moved in weeks, not quarters.",
      author: "Founder, Aether Home",
    },
  },
  {
    slug: "northwind-supply",
    name: "Northwind Supply",
    category: "Sports & Outdoors",
    badge: "3.1x",
    cover: "/work/02.svg",
    summary: "3.1x ROAS in Q2",
    challenge: [
      "Northwind was spending heavily on Sponsored Products with little structure. ACOS looked acceptable until we separated branded from generic — the account was buying its own name.",
      "Listings for hero SKUs were thin on comparison content, so cold traffic bounced. Scaling bids on a weak page only burned more budget.",
    ],
    approach: [
      "We rebuilt campaign architecture around intent, harvested converting terms into exact, and cut placements that never paid back.",
      "Listing work focused on the hero SKU: a clearer image stack, comparison modules, and backend terms aligned to how outdoor buyers actually search.",
    ],
    results: [
      { value: "3.1x", label: "ROAS in Q2" },
      { value: "−38%", label: "wasted ad spend" },
      { value: "+41%", label: "hero SKU conversion" },
    ],
    quote: {
      text: "We finally knew what the ads were buying. Spend went further because the page could convert it.",
      author: "Head of Growth, Northwind Supply",
    },
  },
  {
    slug: "lumen-beauty",
    name: "Lumen Beauty",
    category: "Beauty",
    badge: "+1.8k",
    cover: "/work/03.svg",
    summary: "1.8k reviews in 4 months",
    challenge: [
      "Lumen had a loyal repeat base off Amazon and almost no review velocity on the listing. Shoppers compared them to bigger brands with thousands of ratings.",
      "Early review tactics they had considered would have put the account at risk. They needed a compliant path that still moved the number.",
    ],
    approach: [
      "We tightened the listing so the product experience matched the promise, then used Amazon’s official request flows and Vine where eligible.",
      "Packaging reminders stayed neutral. Creative and A+ were rebuilt around the objections showing up in early reviews, so new ratings and conversion rose together.",
    ],
    results: [
      { value: "+1.8k", label: "reviews in 4 months" },
      { value: "4.7", label: "average star rating" },
      { value: "+52%", label: "organic sessions" },
    ],
    quote: {
      text: "Reviews finally started compounding without us taking shortcuts. Rank followed.",
      author: "Brand Lead, Lumen Beauty",
    },
  },
  {
    slug: "forge-tools",
    name: "Forge Tools",
    category: "Tools",
    badge: "+86%",
    cover: "/work/04.svg",
    summary: "Listing CVR +86%",
    challenge: [
      "Forge’s catalog looked technical and crowded. Titles led with SKU codes. Infographics were unreadable on a phone. Conversion sat well below the parent category.",
      "Traffic was not the problem. The listing did not answer the three questions a contractor asks in the first five seconds.",
    ],
    approach: [
      "We rewrote titles and bullets around use-case and spec, rebuilt the image stack for mobile, and used A+ to show the product next to the jobs it wins.",
      "Ads were paused on the weakest SKUs until conversion recovered, then scaled on the SKUs the new page could actually close.",
    ],
    results: [
      { value: "+86%", label: "listing conversion" },
      { value: "+29%", label: "session percentage" },
      { value: "2.4x", label: "PPC efficiency" },
    ],
    quote: {
      text: "Same traffic, different page. Conversion is the cheapest growth lever we had ignored.",
      author: "Owner, Forge Tools",
    },
  },
  {
    slug: "cedar-and-co",
    name: "Cedar & Co.",
    category: "Grocery",
    badge: "Top 3",
    cover: "/work/05.svg",
    summary: "Ranked top 3 in category",
    challenge: [
      "Cedar & Co. was buried on page two for its core keyword despite a solid product and competitive price. Inventory was fine; visibility was not.",
      "Content and ads were generic. The listing did not own a distinct benefit, so it lost the click to louder brands.",
    ],
    approach: [
      "We repositioned the listing around a single, searchable benefit, rebuilt images and A+ to prove it, and aligned PPC exacts to the terms that could actually rank.",
      "Review velocity and restock discipline were treated as ranking inputs, not afterthoughts. We protected buy box and inventory while traffic ramped.",
    ],
    results: [
      { value: "Top 3", label: "category rank" },
      { value: "+180%", label: "organic sales" },
      { value: "+3.4x", label: "keyword impressions" },
    ],
    quote: {
      text: "We stopped renting page one with ads and started earning it. That changed the P&L.",
      author: "Co-founder, Cedar & Co.",
    },
  },
  {
    slug: "pulse-wearables",
    name: "Pulse Wearables",
    category: "Electronics",
    badge: "+112%",
    cover: "/work/06.svg",
    summary: "Brand site + Amazon lift",
    challenge: [
      "Pulse was running Amazon and a brand site as two disconnected channels. Creative, offers, and measurement did not match, so neither side compounded.",
      "The Amazon listing looked like a different brand than the site. Returning site visitors did not recognize the product in search.",
    ],
    approach: [
      "We aligned brand, listing, and landing pages around one story, then built Amazon-specific creative that still felt like Pulse.",
      "PPC and site campaigns shared audiences and offers where the platforms allowed. Listing conversion and site-assisted Amazon sales were reviewed together, not in silos.",
    ],
    results: [
      { value: "+112%", label: "Amazon sales" },
      { value: "+44%", label: "brand-search conversion" },
      { value: "2.1x", label: "site-to-Amazon lift" },
    ],
    quote: {
      text: "Amazon finally looked like us. Traffic from the site started converting instead of bouncing.",
      author: "CMO, Pulse Wearables",
    },
  },
];

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find((study) => study.slug === slug);
}
