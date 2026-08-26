import RevealHeading from "@/components/interactions/RevealHeading";

export default function Intro() {
  return (
    <section
      id="intro"
      className="section-padding relative overflow-hidden border-t border-edge"
    >
      <div className="content-width">
        <p className="mb-6 text-sm font-medium uppercase tracking-[0.2em] text-violet">
          Sell Crafto
        </p>
        <RevealHeading className="font-display max-w-4xl text-4xl leading-[1.05] tracking-display text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
          We grow Amazon brands.
        </RevealHeading>
        <div className="mt-10 max-w-2xl space-y-1 text-lg leading-relaxed text-muted md:text-xl">
          <p>Sell Crafto optimizes your Amazon product listings to convert,</p>
          <p>
            then scales you with reviews, paid ads, and high-converting
            creative.
          </p>
        </div>
      </div>
    </section>
  );
}
