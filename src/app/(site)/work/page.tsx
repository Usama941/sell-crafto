import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Work from "@/components/Work";
import Results from "@/components/Results";
import CTASection from "@/components/CTASection";
import { getProjects } from "@/lib/content";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Work",
  description: "A sample of the brands we've grown across categories.",
};

export default async function WorkPage() {
  const studies = await getProjects();

  return (
    <div className="w-full">
      <PageHeader
        eyebrow="Work"
        title="Selected results"
        subtitle="A sample of the brands we've grown across categories."
      />
      <Work studies={studies} />
      <Results />
      <CTASection />
    </div>
  );
}
