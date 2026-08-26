import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import { getPrivacyPage, getSiteSettings } from "@/lib/content";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPrivacyPage();
  return {
    title: page.title,
    description: page.subtitle,
  };
}

function PrivacyFallback({ email }: { email: string }) {
  return (
    <>
      <p className="text-sm text-muted">Last updated: August 24, 2026</p>

      <div className="mt-10 space-y-12 text-base leading-relaxed text-muted md:text-lg">
        <section>
          <h2 className="font-display text-2xl tracking-display text-foreground md:text-3xl">
            Introduction
          </h2>
          <p className="mt-4">
            Sell Crafto (&quot;we&quot;, &quot;us&quot;) provides Amazon growth
            services for brands. This page describes, at a high level, how we
            handle information when you visit sellcrafto.com or contact us. It
            is a generic template, not a complete legal policy.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl tracking-display text-foreground md:text-3xl">
            Information We Collect
          </h2>
          <p className="mt-4">
            We may collect information you submit through forms (such as name,
            email, store URL, and a short note), as well as basic technical
            data that browsers typically send (for example IP address, browser
            type, and pages viewed). We do not ask for payment card details on
            this site.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl tracking-display text-foreground md:text-3xl">
            How We Use Information
          </h2>
          <p className="mt-4">
            We use the information we collect to respond to inquiries, provide
            and improve our services, operate and secure this website, and
            communicate with you about work you have asked us to do. We do not
            sell your personal information.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl tracking-display text-foreground md:text-3xl">
            Cookies &amp; Analytics
          </h2>
          <p className="mt-4">
            This site may use cookies or similar technologies, including
            analytics tools, to understand how pages are used and to keep the
            experience working as expected. You can control cookies through
            your browser settings. Disabling cookies may affect some features.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl tracking-display text-foreground md:text-3xl">
            Third-Party Services
          </h2>
          <p className="mt-4">
            We may use third-party providers for hosting, analytics, email, or
            advertising operations. Those providers process information under
            their own terms. We only share what is needed to run the site and
            deliver the services you request.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl tracking-display text-foreground md:text-3xl">
            Data Retention
          </h2>
          <p className="mt-4">
            We keep inquiry and project-related information for as long as
            needed to handle your request, meet operational or legal
            obligations, and resolve disputes. When information is no longer
            needed, we delete or anonymize it where practical.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl tracking-display text-foreground md:text-3xl">
            Your Rights
          </h2>
          <p className="mt-4">
            Depending on where you live, you may have the right to access,
            correct, delete, or restrict the use of your personal information,
            and to object to certain processing. To make a request, email us
            using the address below. We may need to verify your identity before
            fulfilling it.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl tracking-display text-foreground md:text-3xl">
            Contact
          </h2>
          <p className="mt-4">
            Questions about this policy or your information can be sent to{" "}
            <a
              href={`mailto:${email}`}
              className="text-foreground transition-colors hover:text-violet"
            >
              {email}
            </a>
            .
          </p>
        </section>
      </div>
    </>
  );
}

export default async function PrivacyPage() {
  const [page, settings] = await Promise.all([
    getPrivacyPage(),
    getSiteSettings(),
  ]);

  return (
    <div className="w-full">
      <PageHeader
        eyebrow="Legal"
        title={page.title}
        subtitle={page.subtitle}
      />
      {/*
        Placeholder privacy template only. Review and replace this copy with
        counsel-approved language before launch.
      */}
      <section className="section-padding content-width border-t border-edge">
        <div className="max-w-3xl">
          {page.fromDatabase ? (
            <div className="space-y-6 text-base leading-relaxed text-muted md:text-lg">
              {page.body.map((paragraph) => (
                <p key={paragraph.slice(0, 48)}>{paragraph}</p>
              ))}
            </div>
          ) : (
            <PrivacyFallback email={settings.email} />
          )}
        </div>
      </section>
    </div>
  );
}
