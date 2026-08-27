import ResultsCount from "@/components/ResultsCount";
import { getResultsContent } from "@/lib/content";

/** Server wrapper: loads stats/section copy, then hands off to the GSAP client. */
export default async function Results() {
  const { eyebrow, heading, subheading, stats } = await getResultsContent();

  return (
    <ResultsCount
      eyebrow={eyebrow}
      heading={heading}
      subheading={subheading}
      stats={stats}
    />
  );
}
