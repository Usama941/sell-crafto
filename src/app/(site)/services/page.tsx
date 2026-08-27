import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Services from "@/components/Services";
import Results from "@/components/Results";
import CTASection from "@/components/CTASection";
import { getSection } from "@/lib/content";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Services",
  description:
    "Full-funnel Amazon growth — listings, ads, reviews, and creative, run by one team.",
};

export default async function ServicesPage() {
  const section = await getSection("services");

  return (
    <div className="w-full">
      <PageHeader
        eyebrow={section.eyebrow}
        title={section.heading}
        subtitle={
          section.subheading ||
          "Full-funnel Amazon growth — listings, ads, reviews, and creative, run by one team."
        }
      />
      <Services />
      <Results />
      <CTASection />
    </div>
  );
}
