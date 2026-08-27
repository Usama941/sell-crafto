import WorkGrid from "@/components/WorkGrid";
import { getProjects, getSection } from "@/lib/content";

/** Server wrapper: loads published projects, then hands off to the GSAP/Tilt client. */
export default async function Work() {
  const [studies, section] = await Promise.all([
    getProjects(),
    getSection("work"),
  ]);

  return (
    <WorkGrid
      studies={studies}
      eyebrow={section.eyebrow}
      heading={section.heading}
      subheading={section.subheading}
    />
  );
}
