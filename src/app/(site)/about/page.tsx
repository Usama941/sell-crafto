import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import About from "@/components/About";
import Clients from "@/components/Clients";
import CTASection from "@/components/CTASection";
import { getClients } from "@/lib/content";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "About",
  description: "Sell Crafto is a growth partner for Amazon sellers.",
};

export default async function AboutPage() {
  const logos = await getClients();

  return (
    <div className="w-full">
      <PageHeader
        eyebrow="About"
        title="We grow Amazon brands"
        subtitle="Sell Crafto is a growth partner for Amazon sellers."
      />
      <About />
      <Clients logos={logos} />
      <CTASection />
    </div>
  );
}
