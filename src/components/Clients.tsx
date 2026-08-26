import RevealHeading from "@/components/interactions/RevealHeading";
import type { LogoItem } from "@/lib/site";

type ClientsProps = {
  logos: LogoItem[];
};

export default function Clients({ logos }: ClientsProps) {
  return (
    <section
      id="clients"
      className="section-padding relative border-t border-edge"
    >
      <div className="content-width">
        <div className="mb-14 max-w-xl md:mb-20">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-violet">
            Clients
          </p>
          <RevealHeading className="font-display text-3xl tracking-display text-foreground sm:text-4xl md:text-5xl">
            Brands we grow with
          </RevealHeading>
        </div>

        <ul className="grid grid-cols-2 gap-px bg-foreground/10 sm:grid-cols-3">
          {logos.map((logo) => (
            <li
              key={`${logo.name}-${logo.src}`}
              className="group flex h-28 items-center justify-center bg-background px-6 md:h-40"
              data-cursor="hover"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={logo.src}
                alt={logo.name}
                className="max-h-10 w-auto max-w-[9rem] object-contain opacity-45 grayscale transition-all duration-500 ease-out group-hover:opacity-100 group-hover:grayscale-0 md:max-h-12 md:max-w-[11rem]"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
