import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Work from "@/components/Work";
import Results from "@/components/Results";
import CTASection from "@/components/CTASection";
import { getSection } from "@/lib/content";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Work",
  description: "A sample of the brands we've grown across categories.",
};

export default async function WorkPage() {
  const section = await getSection("work");

  return (
    <div className="w-full">
      <PageHeader
        eyebrow={section.eyebrow}
        title={section.heading}
        subtitle={
          section.subheading ||
          "A sample of the brands we've grown across categories."
        }
      />
      <Work />
      <Results />
      <CTASection />
    </div>
  );
}
