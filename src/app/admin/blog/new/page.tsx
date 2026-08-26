import type { Metadata } from "next";
import Link from "next/link";
import PostForm from "@/components/admin/PostForm";

export const metadata: Metadata = {
  title: "New post",
};

export default function NewPostPage() {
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
        New post
      </h1>
      <p className="mt-3 max-w-xl text-sm text-muted">
        Slug is generated from the title and stays editable.
      </p>
      <div className="mt-10">
        <PostForm />
      </div>
    </div>
  );
}
