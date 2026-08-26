import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import TiltCard from "@/components/interactions/TiltCard";
import { getPosts } from "@/lib/content";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Blog",
  description: "Playbooks and lessons from growing Amazon brands.",
};

export default async function BlogPage() {
  const posts = await getPosts();

  return (
    <div className="w-full">
      <PageHeader
        eyebrow="Blog"
        title="Growth notes"
        subtitle="Playbooks and lessons from growing Amazon brands."
      />
      <section className="section-padding content-width border-t border-edge">
        <ul className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => {
            const meta = [post.category, post.date, post.readingTime].filter(
              Boolean,
            );
            return (
              <li key={post.slug}>
                <TiltCard className="h-full">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="flex h-full flex-col rounded-xl border border-edge bg-surface p-6 transition-opacity duration-300 hover:opacity-95 md:p-8"
                  >
                    <p className="text-xs font-medium uppercase tracking-wide text-muted">
                      {meta.map((item, index) => (
                        <span key={`${item}-${index}`}>
                          {index > 0 ? (
                            <span className="mx-2 text-muted/50">·</span>
                          ) : null}
                          {item}
                        </span>
                      ))}
                    </p>
                    <h2 className="mt-4 font-display text-2xl tracking-display text-foreground">
                      {post.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-muted md:text-base">
                      {post.excerpt}
                    </p>
                  </Link>
                </TiltCard>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
