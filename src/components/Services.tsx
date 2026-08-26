import RevealHeading from "@/components/interactions/RevealHeading";

type Service = {
  title: string;
  description: string;
  highlight?: string;
  lead?: boolean;
};

const SERVICES: Service[] = [
  {
    title: "Product Listing Optimization",
    description:
      "Full-funnel listing rebuilds that turn browsers into buyers.",
    highlight:
      "Titles, images, A+ content and keywords engineered to convert",
    lead: true,
  },
  {
    title: "Sales Growth",
    description:
      "Rank, velocity, and revenue strategies across your catalog.",
  },
  {
    title: "Review Generation",
    description:
      "Compliant systems that build trust and outpace competitors.",
  },
  {
    title: "Amazon PPC / Ads",
    description:
      "Sponsored campaigns structured, tested, and scaled for ROAS.",
  },
  {
    title: "Creative & Design",
    description:
      "Main images and storefront creative that stop the scroll.",
  },
  {
    title: "Web Development",
    description:
      "Brand sites and landing pages beyond the marketplace.",
  },
];

function ArrowIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="28"
      height="28"
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden
    >
      <path
        d="M6 14h14m0 0-5.5-5.5M20 14l-5.5 5.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Services() {
  return (
    <section
      id="services"
      className="section-padding overflow-x-hidden border-t border-edge"
    >
      <div className="content-width">
        <div className="mb-16 max-w-2xl md:mb-20">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-violet">
            Services
          </p>
          <RevealHeading className="font-display text-3xl tracking-display text-foreground sm:text-4xl md:text-5xl">
            Everything to grow on Amazon
          </RevealHeading>
        </div>

        <ul className="border-t border-edge">
          {SERVICES.map((service, index) => {
            const num = String(index + 1).padStart(2, "0");

            return (
              <li
                key={service.title}
                className="group relative border-b border-edge"
                data-cursor="hover"
              >
                <div
                  className={`relative flex items-start justify-between gap-8 overflow-hidden py-8 md:py-10 ${
                    service.lead ? "md:py-12" : ""
                  }`}
                >
                  <div className="min-w-0 max-w-3xl pr-10 md:pr-16">
                    <h3
                      className={`font-display tracking-display text-foreground ${
                        service.lead
                          ? "text-2xl sm:text-3xl md:text-4xl"
                          : "text-xl sm:text-2xl md:text-3xl"
                      }`}
                    >
                      <span className="text-muted">{num}</span>
                      <span className="mx-2 text-muted md:mx-3">—</span>
                      <span>{service.title}</span>
                    </h3>

                    {service.highlight && (
                      <p className="mt-4 max-w-xl border-l-2 border-orange pl-4 text-sm font-medium leading-snug text-foreground/90 md:mt-5 md:text-base">
                        {service.highlight}
                      </p>
                    )}

                    <p className="mt-3 text-base text-muted md:mt-4 md:text-lg">
                      {service.description}
                    </p>
                  </div>

                  <span
                    className="pointer-events-none absolute right-3 top-1/2 flex -translate-y-1/2 text-orange opacity-0 transition-all duration-500 ease-out group-hover:translate-x-0 group-hover:opacity-100 translate-x-2"
                    aria-hidden
                  >
                    <ArrowIcon className="h-7 w-7 md:h-8 md:w-8" />
                  </span>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
