import type { Metadata } from "next";
import Link from "next/link";
import { createServerSupabase } from "@/lib/supabase/server";
import DeleteButton from "@/components/admin/DeleteButton";
import { deletePost } from "./actions";

export const metadata: Metadata = {
  title: "Blog",
};

export const dynamic = "force-dynamic";

type PostRow = {
  id: string;
  slug: string;
  title: string;
  category: string;
  cover_url: string | null;
  is_published: boolean;
  published_at: string | null;
};

export default async function AdminBlogPage() {
  const supabase = await createServerSupabase();
  const { data, error } = await supabase
    .from("posts")
    .select("id, slug, title, category, cover_url, is_published, published_at")
    .order("published_at", { ascending: false });

  const posts = (data ?? []) as PostRow[];

  return (
    <div>
      <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-violet">
        Site
      </p>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl tracking-display text-foreground md:text-4xl">
            Blog
          </h1>
          <p className="mt-3 max-w-xl text-sm text-muted">
            Posts on /blog. Unpublished rows stay in this list.
          </p>
        </div>
        <Link
          href="/admin/blog/new"
          className="inline-flex items-center justify-center rounded-full bg-signature-gradient px-5 py-2.5 font-display text-sm font-semibold tracking-display text-off-white transition-opacity hover:opacity-90"
        >
          New post
        </Link>
      </div>
      {error ? (
        <p className="mt-6 text-sm text-orange" role="alert">
          {error.message}
        </p>
      ) : null}

      <div className="mt-10 overflow-x-auto rounded-xl border border-edge">
        <table className="w-full min-w-[40rem] text-left text-sm">
          <thead className="border-b border-edge text-xs uppercase tracking-[0.14em] text-muted">
            <tr>
              <th className="px-4 py-3 font-medium">Cover</th>
              <th className="px-4 py-3 font-medium">Title</th>
              <th className="px-4 py-3 font-medium">Category</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium"> </th>
            </tr>
          </thead>
          <tbody>
            {posts.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-muted">
                  No posts yet.
                </td>
              </tr>
            ) : (
              posts.map((post) => (
                <tr key={post.id} className="border-b border-edge last:border-0">
                  <td className="px-4 py-3">
                    {post.cover_url ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={post.cover_url}
                        alt=""
                        className="h-10 w-16 rounded object-cover"
                      />
                    ) : (
                      <span className="text-muted">—</span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <p className="text-foreground">{post.title}</p>
                    <p className="mt-0.5 text-xs text-muted">{post.slug}</p>
                  </td>
                  <td className="px-4 py-3 text-muted">{post.category || "—"}</td>
                  <td className="px-4 py-3 text-muted">
                    {post.is_published ? "Published" : "Draft"}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <Link
                      href={`/admin/blog/${post.id}`}
                      className="mr-3 text-sm text-muted transition-colors hover:text-foreground"
                    >
                      Edit
                    </Link>
                    <DeleteButton id={post.id} onDelete={deletePost} />
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
