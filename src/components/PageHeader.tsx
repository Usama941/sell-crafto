import RevealHeading from "@/components/interactions/RevealHeading";

type PageHeaderProps = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
};

export default function PageHeader({
  eyebrow,
  title,
  subtitle,
}: PageHeaderProps) {
  return (
    <section className="section-padding content-width pt-[calc(var(--header-h)+2.5rem)] md:pt-[calc(var(--header-h)+4rem)]">
      {eyebrow ? (
        <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-violet">
          {eyebrow}
        </p>
      ) : null}
      <RevealHeading
        as="h1"
        className="font-display text-4xl tracking-display text-foreground sm:text-5xl md:text-6xl lg:text-7xl"
      >
        {title}
      </RevealHeading>
      {subtitle ? (
        <p className="mt-6 max-w-2xl text-lg text-muted md:text-xl">
          {subtitle}
        </p>
      ) : null}
    </section>
  );
}
