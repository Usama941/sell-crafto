import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHeader from "@/components/PageHeader";
import { getServiceBySlug, getServices } from "@/lib/content";

export const revalidate = 60;

type ServicePageProps = {
  params: { slug: string };
};

export async function generateStaticParams() {
  const services = await getServices();
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const service = await getServiceBySlug(params.slug);
  if (!service) notFound();

  return {
    title: service.title,
    description: service.summary,
  };
}

export default async function ServicePage({ params }: ServicePageProps) {
  const service = await getServiceBySlug(params.slug);
  if (!service) notFound();

  return (
    <div className="w-full">
      <PageHeader
        eyebrow="Services"
        title={service.title}
        subtitle={service.summary}
      />
      <article className="section-padding content-width border-t border-edge">
        <div className="max-w-3xl">
          {service.cover_url ? (
            <div className="mb-10 overflow-hidden rounded-xl border border-edge">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={service.cover_url}
                alt=""
                className="aspect-[16/9] w-full object-cover"
              />
            </div>
          ) : null}

          {service.highlight ? (
            <p className="mb-10 max-w-xl border-l-2 border-orange pl-4 text-sm font-medium leading-snug text-foreground/90 md:text-base">
              {service.highlight}
            </p>
          ) : null}

          <div className="prose prose-lg max-w-3xl space-y-6 text-lg leading-relaxed text-muted">
            {service.body.map((paragraph) => (
              <p key={paragraph.slice(0, 48)}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-16 flex flex-col gap-6 border-t border-edge pt-10 sm:flex-row sm:items-center sm:justify-between">
            <Link
              href="/services"
              className="text-sm text-muted transition-colors hover:text-foreground"
            >
              ← All services
            </Link>
            <Link
              href="/contact"
              className="inline-flex rounded-full bg-signature-gradient px-6 py-3 font-display text-sm font-semibold tracking-display text-off-white transition-opacity hover:opacity-90"
            >
              Get your free audit
            </Link>
          </div>
        </div>
      </article>
    </div>
  );
}
