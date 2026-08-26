import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PostForm from "@/components/admin/PostForm";
import { createServerSupabase } from "@/lib/supabase/server";
import type { Post } from "@/lib/types";

export const metadata: Metadata = {
  title: "Edit post",
};

export const dynamic = "force-dynamic";

export default async function EditPostPage({
  params,
}: {
  params: { id: string };
}) {
  const supabase = await createServerSupabase();
  const { data } = await supabase
    .from("posts")
    .select(
      "id, slug, title, excerpt, category, cover_url, body, reading_time, is_published, published_at, created_at",
    )
    .eq("id", params.id)
    .maybeSingle();

  if (!data) notFound();

  const post = data as Post;

  return (
    <div>
      <Link
        href="/admin/blog"
        className="text-sm text-muted transition-colors hover:text-foreground"
      >
        ← Blog
      </Link>
      <p className="mb-3 mt-8 text-sm font-medium uppercase tracking-[0.2em] text-violet">
        Site
      </p>
      <h1 className="font-display text-3xl tracking-display text-foreground md:text-4xl">
        Edit post
      </h1>
      <p className="mt-3 max-w-xl text-sm text-muted">
        {post.title}
        {post.is_published ? " · Published" : " · Draft"}
      </p>
      <div className="mt-10">
        <PostForm post={post} />
      </div>
    </div>
  );
}
