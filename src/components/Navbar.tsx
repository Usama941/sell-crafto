"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import MagneticButton from "@/components/interactions/MagneticButton";
import ThemeToggle from "@/components/ThemeToggle";
import { phoneHref } from "@/lib/site";

const NAV_LINKS = [
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

type NavbarProps = {
  phone: string;
};

export default function Navbar({ phone }: NavbarProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header
      data-site-nav
      className="fixed inset-x-0 top-9 z-50 overflow-x-clip overflow-y-visible border-b border-edge bg-background transition-theme duration-300"
    >
      <nav
        data-site-nav-bar
        className="content-width flex h-[4.25rem] items-center justify-between gap-6 overflow-visible px-6 md:h-[4.5rem] md:px-10"
      >
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2.5 py-2 transition-opacity hover:opacity-80"
          aria-label="Sell Crafto — Home"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo.png"
            alt=""
            width={160}
            height={40}
            className="h-9 w-auto max-h-10 object-contain object-left md:h-10"
            draggable={false}
          />
          <span className="font-display text-base font-bold tracking-display text-foreground md:text-lg">
            Sell Crafto
          </span>
        </Link>

        <ul className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => {
            const active =
              pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`text-sm transition-colors hover:text-foreground ${
                    active ? "text-foreground" : "text-muted"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={phoneHref(phone)}
            className="hidden text-sm text-muted transition-colors hover:text-foreground lg:inline"
          >
            {phone}
          </a>
          <ThemeToggle />
          <MagneticButton
            href="/contact"
            className="hidden rounded-full bg-signature-gradient px-4 py-2 text-sm font-medium text-off-white transition-opacity hover:opacity-90 sm:inline-flex"
            strength={0.35}
          >
            Get your free audit
          </MagneticButton>

          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="flex h-9 w-9 items-center justify-center text-foreground md:hidden"
          >
            <span className="sr-only">Menu</span>
            <div className="flex w-5 flex-col gap-1.5">
              <span
                className={`h-px w-full bg-foreground transition-transform ${open ? "translate-y-[3.5px] rotate-45" : ""}`}
              />
              <span
                className={`h-px w-full bg-foreground transition-opacity ${open ? "opacity-0" : ""}`}
              />
              <span
                className={`h-px w-full bg-foreground transition-transform ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`}
              />
            </div>
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-edge bg-background px-6 py-6 md:hidden">
          <ul className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => {
              const active =
              pathname === link.href || pathname.startsWith(`${link.href}/`);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className={`font-display text-xl tracking-display ${
                      active ? "text-foreground" : "text-muted"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
            <li className="pt-2">
              <a
                href={phoneHref(phone)}
                className="text-sm text-muted"
              >
                {phone}
              </a>
            </li>
            <li className="pt-2">
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="inline-flex rounded-full bg-signature-gradient px-5 py-2.5 text-sm font-medium text-off-white"
              >
                Get your free audit
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
