import type { Metadata } from "next";
import Hero from "@/components/Hero";
import Intro from "@/components/Intro";
import Services from "@/components/Services";
import Results from "@/components/Results";
import Work from "@/components/Work";
import Clients from "@/components/Clients";
import Partners from "@/components/Partners";
import CTASection from "@/components/CTASection";
import { getClients, getProjects } from "@/lib/content";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Home",
  description:
    "Sell Crafto optimizes your Amazon product listings to convert, then scales you with reviews, paid ads, and high-converting creative.",
};

export default async function Home() {
  const [studies, logos] = await Promise.all([getProjects(), getClients()]);

  return (
    <div className="w-full">
      <Hero />
      <Intro />
      <Services />
      <Results />
      <Work studies={studies} />
      <Clients logos={logos} />
      <Partners logos={logos} />
      <CTASection />
    </div>
  );
}
