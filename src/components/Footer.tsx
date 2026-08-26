import Link from "next/link";
import { phoneHref } from "@/lib/site";

const FOOTER_LINKS = [
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

type FooterProps = {
  email: string;
  phone: string;
  linkedin_url: string;
  instagram_url: string;
  x_url: string;
};

export default function Footer({
  email,
  phone,
  linkedin_url,
  instagram_url,
  x_url,
}: FooterProps) {
  const year = new Date().getFullYear();
  const socials = [
    { label: "LinkedIn", href: linkedin_url },
    { label: "Instagram", href: instagram_url },
    { label: "X", href: x_url },
  ];

  return (
    <footer className="border-t border-edge">
      <div className="content-width section-padding !pt-14 !pb-12 md:!pt-16 md:!pb-14">
        <div className="flex flex-col gap-12 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <Link
              href="/"
              className="font-display text-2xl tracking-display text-foreground transition-opacity hover:opacity-80 md:text-3xl"
            >
              Sell Crafto
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-muted md:text-base">
              We grow Amazon brands — growth that converts, then compounds.
            </p>
            <div className="mt-6 flex flex-col gap-2 text-sm text-muted">
              <a
                href={`mailto:${email}`}
                className="transition-colors hover:text-foreground"
              >
                {email}
              </a>
              <a
                href={phoneHref(phone)}
                className="transition-colors hover:text-foreground"
              >
                {phone}
              </a>
              <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-2">
                {socials.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors hover:text-foreground"
                    >
                      {social.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-8 gap-y-3">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-edge pt-8 text-xs text-muted/60 sm:flex-row sm:items-center sm:justify-between md:mt-16">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <p>© {year} Sell Crafto. All rights reserved.</p>
            <Link
              href="/privacy"
              className="text-sm text-muted transition-colors hover:text-foreground"
            >
              Privacy Policy
            </Link>
          </div>
          <p>Built for Amazon brands that want to grow.</p>
        </div>
      </div>
    </footer>
  );
}
