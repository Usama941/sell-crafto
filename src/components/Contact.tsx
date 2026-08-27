"use client";

import { type FormEvent } from "react";
import MagneticButton from "@/components/interactions/MagneticButton";
import RevealHeading from "@/components/interactions/RevealHeading";

type ContactProps = {
  email: string;
  linkedin_url: string;
  instagram_url: string;
  x_url: string;
  eyebrow: string;
  heading: string;
  subheading?: string;
};

export default function Contact({
  email,
  linkedin_url,
  instagram_url,
  x_url,
  eyebrow,
  heading,
  subheading,
}: ContactProps) {
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
  };

  const socials = [
    { label: "LinkedIn", href: linkedin_url },
    { label: "Instagram", href: instagram_url },
    { label: "X", href: x_url },
  ];

  return (
    <section
      id="contact"
      className="section-padding relative border-t border-edge"
    >
      <div className="content-width">
        <div className="grid gap-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-20">
          <div>
            {eyebrow ? (
              <p className="mb-6 text-sm font-medium uppercase tracking-[0.2em] text-violet">
                {eyebrow}
              </p>
            ) : null}
            <RevealHeading className="font-display max-w-3xl text-4xl leading-[1.02] tracking-display text-foreground sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl">
              {heading}
            </RevealHeading>
            {subheading ? (
              <p className="mt-6 max-w-xl text-base text-muted md:text-lg">
                {subheading}
              </p>
            ) : null}

            <MagneticButton
              href={`mailto:${email}`}
              className="mt-10 inline-flex items-center rounded-full bg-orange px-8 py-4 font-display text-base font-semibold tracking-display text-ink orange-glow md:mt-12 md:px-10 md:py-5 md:text-lg"
            >
              {email}
            </MagneticButton>

            <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
              {socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-muted transition-colors duration-300 hover:text-foreground"
                  >
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-6 border-t border-edge pt-10 lg:border-t-0 lg:pt-0"
            noValidate
          >
            <p className="text-sm text-muted">
              Or send a note — we&apos;ll reply within one business day.
            </p>

            <label className="block">
              <span className="mb-2 block text-xs uppercase tracking-[0.16em] text-muted">
                Name
              </span>
              <input
                type="text"
                name="name"
                autoComplete="name"
                placeholder="Your name"
                className="w-full border-b border-foreground/15 bg-transparent py-3 text-base text-foreground outline-none transition-colors placeholder:text-muted/50 focus:border-violet"
              />
            </label>

            <label className="block">
              <span className="mb-2 block text-xs uppercase tracking-[0.16em] text-muted">
                Store URL
              </span>
              <input
                type="url"
                name="store"
                placeholder="amazon.com/stores/…"
                className="w-full border-b border-foreground/15 bg-transparent py-3 text-base text-foreground outline-none transition-colors placeholder:text-muted/50 focus:border-violet"
              />
            </label>

            <label className="block">
              <span className="mb-2 block text-xs uppercase tracking-[0.16em] text-muted">
                Message
              </span>
              <textarea
                name="message"
                rows={3}
                placeholder="What are you looking to grow?"
                className="w-full resize-none border-b border-foreground/15 bg-transparent py-3 text-base text-foreground outline-none transition-colors placeholder:text-muted/50 focus:border-violet"
              />
            </label>

            <MagneticButton
              as="button"
              type="submit"
              className="mt-2 self-start font-display text-sm tracking-display text-foreground transition-colors hover:text-orange"
            >
              Send message →
            </MagneticButton>
          </form>
        </div>
      </div>
    </section>
  );
}
