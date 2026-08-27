import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHeader from "@/components/PageHeader";
import { getProjectBySlug, getProjects } from "@/lib/content";

export const revalidate = 60;

type CaseStudyPageProps = {
  params: { slug: string };
};

export async function generateStaticParams() {
  const studies = await getProjects();
  return studies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({
  params,
}: CaseStudyPageProps): Promise<Metadata> {
  const study = await getProjectBySlug(params.slug);
  if (!study) notFound();

  return {
    title: study.name,
    description: study.summary,
  };
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const study = await getProjectBySlug(params.slug);
  if (!study) notFound();

  return (
    <div className="w-full">
      <PageHeader
        eyebrow={study.category}
        title={study.name}
        subtitle={study.summary}
      />

      {study.cover ? (
        <section className="content-width pb-4 md:pb-6">
          <div className="overflow-hidden rounded-xl border border-edge bg-background">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={study.cover}
              alt=""
              className="aspect-[16/9] w-full object-cover"
            />
          </div>
        </section>
      ) : null}

      <section className="section-padding border-t border-edge">
        <div className="content-width">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-violet">
            Results
          </p>
          <div className="grid gap-14 sm:grid-cols-3 sm:gap-10 lg:gap-16">
            {study.results.map((stat) => (
              <div key={stat.label} className="text-center sm:text-left">
                <p className="font-display text-5xl tracking-display text-signature-gradient md:text-6xl lg:text-7xl">
                  {stat.value}
                </p>
                <p className="mt-4 text-sm uppercase tracking-[0.14em] text-muted md:text-base md:normal-case md:tracking-normal">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding content-width border-t border-edge">
        <div className="max-w-3xl">
          <h2 className="font-display text-2xl tracking-display text-foreground md:text-3xl">
            The challenge
          </h2>
          <div className="mt-6 space-y-5 text-lg leading-relaxed text-muted">
            {study.challenge.map((paragraph) => (
              <p key={paragraph.slice(0, 40)}>{paragraph}</p>
            ))}
          </div>

          <h2 className="mt-16 font-display text-2xl tracking-display text-foreground md:text-3xl">
            Our approach
          </h2>
          <div className="mt-6 space-y-5 text-lg leading-relaxed text-muted">
            {study.approach.map((paragraph) => (
              <p key={paragraph.slice(0, 40)}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      {study.quote ? (
        <section className="section-padding content-width border-t border-edge">
          <blockquote className="max-w-3xl">
            <p className="font-display text-3xl tracking-display text-foreground sm:text-4xl md:text-5xl">
              “{study.quote.text}”
            </p>
            <footer className="mt-6 text-sm text-muted md:text-base">
              {study.quote.author}
            </footer>
          </blockquote>
        </section>
      ) : null}

      <section className="section-padding content-width border-t border-edge">
        <div className="flex max-w-3xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <Link
            href="/work"
            className="text-sm text-muted transition-colors hover:text-foreground"
          >
            ← All work
          </Link>
          <Link
            href="/contact"
            className="inline-flex rounded-full bg-signature-gradient px-6 py-3 font-display text-sm font-semibold tracking-display text-off-white transition-opacity hover:opacity-90"
          >
            Get your free audit
          </Link>
        </div>
      </section>
    </div>
  );
}
