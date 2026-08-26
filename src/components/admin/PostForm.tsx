"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Field from "@/components/admin/Field";
import Textarea from "@/components/admin/Textarea";
import ImageUpload from "@/components/admin/ImageUpload";
import StringListEditor from "@/components/admin/StringListEditor";
import { slugify } from "@/lib/slug";
import type { Post } from "@/lib/types";
import { createPost, updatePost, deletePost } from "@/app/admin/blog/actions";

type PostFormProps = {
  post?: Post;
};

function toDateInput(value: string | null | undefined) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toISOString().slice(0, 10);
}

export default function PostForm({ post }: PostFormProps) {
  const router = useRouter();
  const isEdit = Boolean(post?.id);

  const [title, setTitle] = useState(post?.title ?? "");
  const [slug, setSlug] = useState(post?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(Boolean(post?.slug));
  const [excerpt, setExcerpt] = useState(post?.excerpt ?? "");
  const [category, setCategory] = useState(post?.category ?? "");
  const [coverUrl, setCoverUrl] = useState(post?.cover_url ?? "");
  const [body, setBody] = useState<string[]>(
    Array.isArray(post?.body) && post.body.length ? post.body.map(String) : [""],
  );
  const [readingTime, setReadingTime] = useState(post?.reading_time ?? "");
  const [published, setPublished] = useState(post?.is_published ?? false);
  const [publishedAt, setPublishedAt] = useState(toDateInput(post?.published_at));
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const [pending, setPending] = useState(false);

  const onTitleChange = (value: string) => {
    setTitle(value);
    if (!slugTouched) setSlug(slugify(value));
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setSaved(false);
    setPending(true);

    const formData = new FormData();
    if (post?.id) formData.set("id", post.id);
    formData.set("title", title);
    formData.set("slug", slug);
    formData.set("excerpt", excerpt);
    formData.set("category", category);
    formData.set("cover_url", coverUrl);
    formData.set("body", JSON.stringify(body));
    formData.set("reading_time", readingTime);
    formData.set("published_at", publishedAt);
    if (published) formData.set("is_published", "on");

    const result: { error?: string; id?: string } = isEdit
      ? await updatePost(formData)
      : await createPost(formData);

    setPending(false);
    if (result.error) {
      setError(result.error);
      return;
    }

    setSaved(true);
    if (!isEdit && result.id) {
      router.replace(`/admin/blog/${result.id}`);
      router.refresh();
    } else {
      router.refresh();
    }
  };

  const onDelete = async () => {
    if (!post?.id) return;
    if (!window.confirm("Delete this post?")) return;
    const formData = new FormData();
    formData.set("id", post.id);
    const result = await deletePost(formData);
    if (result.error) {
      setError(result.error);
      return;
    }
    router.replace("/admin/blog");
    router.refresh();
  };

  return (
    <form onSubmit={onSubmit} className="flex max-w-2xl flex-col gap-6">
      <Field label="Title" value={title} onChange={onTitleChange} required />
      <Field
        label="Slug"
        value={slug}
        onChange={(value) => {
          setSlugTouched(true);
          setSlug(value);
        }}
        hint="Auto-generated from the title; you can edit it."
        required
      />
      <Textarea label="Excerpt" value={excerpt} onChange={setExcerpt} rows={3} />
      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Category" value={category} onChange={setCategory} />
        <Field
          label="Reading time"
          value={readingTime}
          onChange={setReadingTime}
          placeholder="6 min read"
        />
      </div>
      <ImageUpload folder="blog" value={coverUrl} onChange={setCoverUrl} />
      <StringListEditor
        label="Body"
        value={body}
        onChange={setBody}
        addLabel="Add paragraph"
      />
      <Field
        label="Published at"
        type="date"
        value={publishedAt}
        onChange={setPublishedAt}
      />
      <label className="flex items-center gap-3 text-sm text-foreground">
        <input
          type="checkbox"
          checked={published}
          onChange={(e) => setPublished(e.target.checked)}
          className="h-4 w-4 accent-violet"
        />
        Published (shown on /blog)
      </label>

      {error ? (
        <p className="text-sm text-orange" role="alert">
          {error}
        </p>
      ) : null}
      {saved ? (
        <p className="text-sm text-foreground" role="status">
          Saved.
        </p>
      ) : null}

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={pending}
          className="inline-flex items-center justify-center rounded-full bg-signature-gradient px-6 py-3 font-display text-sm font-semibold tracking-display text-off-white transition-opacity hover:opacity-90 disabled:opacity-60"
        >
          {pending ? "Saving…" : isEdit ? "Update post" : "Create post"}
        </button>
        {isEdit ? (
          <button
            type="button"
            onClick={onDelete}
            className="text-sm text-muted transition-colors hover:text-orange"
          >
            Delete
          </button>
        ) : null}
      </div>
    </form>
  );
}
