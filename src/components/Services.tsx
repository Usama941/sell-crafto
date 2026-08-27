import Link from "next/link";
import RevealHeading from "@/components/interactions/RevealHeading";
import { getSection, getServices } from "@/lib/content";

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

export default async function Services() {
  const [services, section] = await Promise.all([
    getServices(),
    getSection("services"),
  ]);

  return (
    <section
      id="services"
      className="section-padding overflow-x-hidden border-t border-edge"
    >
      <div className="content-width">
        <div className="mb-16 max-w-2xl md:mb-20">
          {section.eyebrow ? (
            <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-violet">
              {section.eyebrow}
            </p>
          ) : null}
          <RevealHeading className="font-display text-3xl tracking-display text-foreground sm:text-4xl md:text-5xl">
            {section.heading}
          </RevealHeading>
          {section.subheading ? (
            <p className="mt-4 text-base text-muted md:text-lg">
              {section.subheading}
            </p>
          ) : null}
        </div>

        <ul className="border-t border-edge">
          {services.map((service, index) => {
            const num = String(index + 1).padStart(2, "0");
            const lead = index === 0;

            return (
              <li
                key={service.slug}
                className="group relative border-b border-edge"
                data-cursor="hover"
              >
                <Link
                  href={`/services/${service.slug}`}
                  className={`relative flex items-start justify-between gap-8 overflow-hidden py-8 md:py-10 ${
                    lead ? "md:py-12" : ""
                  }`}
                >
                  <div className="min-w-0 max-w-3xl pr-10 md:pr-16">
                    <h3
                      className={`font-display tracking-display text-foreground ${
                        lead
                          ? "text-2xl sm:text-3xl md:text-4xl"
                          : "text-xl sm:text-2xl md:text-3xl"
                      }`}
                    >
                      <span className="text-muted">{num}</span>
                      <span className="mx-2 text-muted md:mx-3">—</span>
                      <span>{service.title}</span>
                    </h3>

                    {service.highlight ? (
                      <p className="mt-4 max-w-xl border-l-2 border-orange pl-4 text-sm font-medium leading-snug text-foreground/90 md:mt-5 md:text-base">
                        {service.highlight}
                      </p>
                    ) : null}

                    <p className="mt-3 text-base text-muted md:mt-4 md:text-lg">
                      {service.summary}
                    </p>
                  </div>

                  <span
                    className="pointer-events-none absolute right-3 top-1/2 flex -translate-y-1/2 text-orange opacity-0 transition-all duration-500 ease-out translate-x-2 group-hover:translate-x-0 group-hover:opacity-100"
                    aria-hidden
                  >
                    <ArrowIcon className="h-7 w-7 md:h-8 md:w-8" />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
