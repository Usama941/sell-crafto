/**
 * Placeholder blog posts. Replace with a CMS or real articles before launch.
 */
export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readingTime: string;
  category: string;
  cover?: string;
  body: string[];
};

export const POSTS: Post[] = [
  {
    slug: "listing-tweaks-that-lift-conversion",
    title: "5 Listing Tweaks That Lift Conversion",
    excerpt:
      "Small listing changes — title order, image stack, A+ modules — that move conversion without a full rebuild.",
    date: "August 12, 2026",
    readingTime: "6 min read",
    category: "Listings",
    body: [
      "Most Amazon listings leak conversion in the first screen. Shoppers decide in seconds whether the main image, title, and price feel trustworthy. Before you pour more traffic into a listing, fix the page they actually land on.",
      "Start with the title. Lead with the primary keyword and the benefit a buyer would say out loud, then pack in the attributes that filter shoppers: size, count, material. Cut filler brand slogans that eat characters without helping rank or click.",
      "Rebuild the image stack so image one stops the scroll, two through six answer objections, and seven is a comparison or lifestyle proof. Infographics beat lifestyle shots when the product is functional. Keep text large enough to read on a phone.",
      "A+ content is not decoration. Use it to restates the promise, show the product in context, and handle the three objections your reviews keep repeating. Modules that repeat the main image waste the fold.",
      "Finally, align backend search terms with the words people actually type — not synonyms you wish they used. Then watch conversion and session percentage for two weeks before you judge the test. Tweaks compound; relaunches reset learning.",
    ],
  },
  {
    slug: "structure-amazon-ppc-for-roas",
    title: "How to Structure Amazon PPC for ROAS",
    excerpt:
      "A clean campaign architecture so Sponsored Products spend follows products that are ready to convert.",
    date: "July 28, 2026",
    readingTime: "8 min read",
    category: "PPC",
    body: [
      "Amazon PPC fails most often because the account is a pile of campaigns, not a system. Structure should follow the listing: defend what already converts, harvest search terms from auto, then scale exacts that prove ROAS.",
      "Split branded, competitor, and generic intent. Mixing them hides whether you are buying your own name cheaply or overpaying for cold traffic. Give each intent its own campaign with budgets you can actually read at a glance.",
      "Use auto and broad to discover, not to scale. Harvest converting queries into exact match, negate the junk, and keep discovery budgets small. Exact is where you put real money once the listing conversion rate can support it.",
      "Match bids to the funnel, not to a single ACOS target across the catalog. A hero SKU with a strong listing can take a lower ROAS in exchange for rank. A weak listing should not get aggressive bids — fix the page first.",
      "Review search term reports weekly, placements monthly, and catalog winners quarterly. PPC is not a set-and-forget channel. The brands that compound are the ones whose structure still makes sense six months later.",
    ],
  },
  {
    slug: "building-reviews-the-compliant-way",
    title: "Building Reviews the Compliant Way",
    excerpt:
      "How to grow review velocity without shortcuts that put the account at risk.",
    date: "July 9, 2026",
    readingTime: "5 min read",
    category: "Reviews",
    body: [
      "Reviews are social proof and a ranking input, which is why so many sellers get tempted by the wrong tactics. Amazon's rules are not vague on incentivized or gated reviews. If a program would look bad in an account health case, do not run it.",
      "The compliant path is operational: a listing that converts, a post-purchase request through Amazon's official channels, and a product experience that earns the star. Vine, where eligible, is a legitimate early-review program — treat it as seeding, not a forever engine.",
      "Inserts and packaging can remind buyers to share feedback as long as they do not steer toward five stars or off-Amazon collection. Keep the language neutral. The goal is more authentic reviews, not a better mix of ratings you manufactured.",
      "Velocity matters more than a one-time dump of reviews. A steady trickle tells the algorithm the product is alive. Pair review generation with listing quality and ads so the new social proof actually meets traffic.",
      "If you have a review problem, start with the product and the listing. Negative themes in recent reviews are a conversion leak. Fix those, then ask for more feedback. Compounding reviews follow a compounding offer.",
    ],
  },
];

export function getPostBySlug(slug: string): Post | undefined {
  return POSTS.find((post) => post.slug === slug);
}
