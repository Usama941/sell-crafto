import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHeader from "@/components/PageHeader";
import { getPostBySlug, getPosts } from "@/lib/content";

export const revalidate = 60;

type BlogPostPageProps = {
  params: { slug: string };
};

export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const post = await getPostBySlug(params.slug);
  if (!post) notFound();

  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const post = await getPostBySlug(params.slug);
  if (!post) notFound();

  const subtitle = [post.date, post.readingTime].filter(Boolean).join(" · ");

  return (
    <div className="w-full">
      <PageHeader
        eyebrow={post.category}
        title={post.title}
        subtitle={subtitle}
      />
      <article className="section-padding content-width border-t border-edge">
        <div className="max-w-3xl">
          {post.cover ? (
            <div className="mb-10 overflow-hidden rounded-xl border border-edge">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={post.cover}
                alt=""
                className="aspect-[16/9] w-full object-cover"
              />
            </div>
          ) : null}
          <div className="space-y-6 text-lg leading-relaxed text-muted">
            {post.body.map((paragraph) => (
              <p key={paragraph.slice(0, 48)}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-16 flex flex-col gap-6 border-t border-edge pt-10 sm:flex-row sm:items-center sm:justify-between">
            <Link
              href="/blog"
              className="text-sm text-muted transition-colors hover:text-foreground"
            >
              ← All posts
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
