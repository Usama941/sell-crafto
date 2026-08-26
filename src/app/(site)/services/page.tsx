import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Services from "@/components/Services";
import Results from "@/components/Results";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Full-funnel Amazon growth — listings, ads, reviews, and creative, run by one team.",
};

export default function ServicesPage() {
  return (
    <div className="w-full">
      <PageHeader
        eyebrow="Services"
        title="Everything to grow on Amazon"
        subtitle="Full-funnel Amazon growth — listings, ads, reviews, and creative, run by one team."
      />
      <Services />
      <Results />
      <CTASection />
    </div>
  );
}
