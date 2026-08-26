import Link from "next/link";
import RevealHeading from "@/components/interactions/RevealHeading";

export default function CTASection() {
  return (
    <section className="section-padding border-t border-edge">
      <div className="content-width flex flex-col items-center text-center">
        <RevealHeading className="font-display text-3xl tracking-display text-foreground sm:text-4xl md:text-5xl">
          Ready to grow your store?
        </RevealHeading>
        <Link
          href="/contact"
          className="mt-8 inline-flex rounded-full bg-signature-gradient px-8 py-4 font-display text-base font-semibold tracking-display text-off-white"
        >
          Get your free audit
        </Link>
      </div>
    </section>
  );
}
