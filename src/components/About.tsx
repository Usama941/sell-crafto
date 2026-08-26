import RevealHeading from "@/components/interactions/RevealHeading";

const STEPS = [
  {
    title: "Audit",
    copy: "We diagnose listings, ads, and reviews before we spend a dollar.",
  },
  {
    title: "Optimize",
    copy: "Titles, images, A+ content, and keywords rebuilt to convert.",
  },
  {
    title: "Advertise",
    copy: "Sponsored campaigns structured, tested, and scaled for ROAS.",
  },
  {
    title: "Compound",
    copy: "Reviews and creative stacked so rank and revenue keep holding.",
  },
] as const;

const STATS = [
  { value: "3.4", unit: "x", label: "avg sales lift" },
  { value: "10k", unit: "+", label: "reviews driven" },
  { value: "$2M", unit: "+", label: "ad spend managed" },
] as const;

export default function About() {
  return (
    <section
      id="about"
      className="section-padding border-t border-edge"
    >
      <div className="content-width">
        <div className="max-w-2xl">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-violet">
            Who we are
          </p>
          <RevealHeading className="font-display text-3xl tracking-display text-foreground sm:text-4xl md:text-5xl">
            One team. The full funnel.
          </RevealHeading>
          <p className="mt-6 text-lg leading-relaxed text-muted md:text-xl">
            Sell Crafto is a growth partner for Amazon sellers, combining
            listing optimization, advertising, reviews, and creative under one
            roof.
          </p>
        </div>

        <div className="mt-16 border-t border-edge pt-16 md:mt-20 md:pt-20">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-violet">
            How we work
          </p>
          <RevealHeading className="mb-12 font-display text-3xl tracking-display text-foreground sm:text-4xl md:mb-16 md:text-5xl">
            Audit. Optimize. Advertise. Compound.
          </RevealHeading>

          <ol className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12">
            {STEPS.map((step, index) => (
              <li key={step.title}>
                <p className="font-display text-xl tracking-display text-foreground sm:text-2xl">
                  <span className="text-muted">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="mx-2 text-muted">—</span>
                  {step.title}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted md:text-base">
                  {step.copy}
                </p>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-16 border-t border-edge pt-16 md:mt-20 md:pt-20">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-violet">
            Why us
          </p>
          <RevealHeading className="mb-12 font-display text-3xl tracking-display text-foreground sm:text-4xl md:mb-16 md:text-5xl">
            Built to compound
          </RevealHeading>

          <div className="grid gap-14 sm:grid-cols-3 sm:gap-10 lg:gap-16">
            {STATS.map((stat) => (
              <div key={stat.label} className="text-center sm:text-left">
                <p className="font-display text-5xl tracking-display md:text-6xl lg:text-7xl">
                  <span className="text-signature-gradient">{stat.value}</span>
                  <span className="text-orange">{stat.unit}</span>
                </p>
                <p className="mt-4 text-sm uppercase tracking-[0.14em] text-muted md:text-base md:normal-case md:tracking-normal">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
