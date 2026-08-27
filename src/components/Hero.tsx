import HeroClient from "@/components/hero/Hero";
import { getSection } from "@/lib/content";

export default async function Hero() {
  const section = await getSection("hero");

  return (
    <HeroClient
      eyebrow={section.eyebrow}
      heading={section.heading}
      subheading={section.subheading}
    />
  );
}
