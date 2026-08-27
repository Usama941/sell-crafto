import RevealHeading from "@/components/interactions/RevealHeading";
import { getSection } from "@/lib/content";

export default async function Intro() {
  const section = await getSection("hero");
  const subLines = section.subheading
    .split(/\n+/)
    .map((line) => line.trim())
    .filter(Boolean);

  return (
    <section
      id="intro"
      className="section-padding relative overflow-hidden border-t border-edge"
    >
      <div className="content-width">
        {section.eyebrow ? (
          <p className="mb-6 text-sm font-medium uppercase tracking-[0.2em] text-violet">
            {section.eyebrow}
          </p>
        ) : null}
        <RevealHeading className="font-display max-w-4xl text-4xl leading-[1.05] tracking-display text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
          {section.heading}
        </RevealHeading>
        {subLines.length ? (
          <div className="mt-10 max-w-2xl space-y-1 text-lg leading-relaxed text-muted md:text-xl">
            {subLines.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
