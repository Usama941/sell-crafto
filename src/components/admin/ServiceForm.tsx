"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Field from "@/components/admin/Field";
import Textarea from "@/components/admin/Textarea";
import ImageUpload from "@/components/admin/ImageUpload";
import StringListEditor from "@/components/admin/StringListEditor";
import { slugify } from "@/lib/slug";
import type { Service } from "@/lib/types";
import {
  createService,
  updateService,
  deleteService,
} from "@/app/admin/services/actions";

type ServiceFormProps = {
  service?: Service;
};

export default function ServiceForm({ service }: ServiceFormProps) {
  const router = useRouter();
  const isEdit = Boolean(service?.id);

  const [title, setTitle] = useState(service?.title ?? "");
  const [slug, setSlug] = useState(service?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(Boolean(service?.slug));
  const [summary, setSummary] = useState(service?.summary ?? "");
  const [highlight, setHighlight] = useState(service?.highlight ?? "");
  const [coverUrl, setCoverUrl] = useState(service?.cover_url ?? "");
  const [body, setBody] = useState<string[]>(
    Array.isArray(service?.body) && service.body.length
      ? service.body.map(String)
      : [""],
  );
  const [sortOrder, setSortOrder] = useState(String(service?.sort_order ?? 0));
  const [published, setPublished] = useState(service?.is_published ?? false);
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
    if (service?.id) formData.set("id", service.id);
    formData.set("title", title);
    formData.set("slug", slug);
    formData.set("summary", summary);
    formData.set("highlight", highlight);
    formData.set("cover_url", coverUrl);
    formData.set("body", JSON.stringify(body));
    formData.set("sort_order", sortOrder);
    if (published) formData.set("is_published", "on");

    const result: { error?: string; id?: string } = isEdit
      ? await updateService(formData)
      : await createService(formData);

    setPending(false);
    if (result.error) {
      setError(result.error);
      return;
    }

    setSaved(true);
    if (!isEdit && result.id) {
      router.replace(`/admin/services/${result.id}`);
      router.refresh();
    } else {
      router.refresh();
    }
  };

  const onDelete = async () => {
    if (!service?.id) return;
    if (!window.confirm("Delete this service?")) return;
    const formData = new FormData();
    formData.set("id", service.id);
    const result = await deleteService(formData);
    if (result.error) {
      setError(result.error);
      return;
    }
    router.replace("/admin/services");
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
      <Textarea label="Summary" value={summary} onChange={setSummary} rows={3} />
      <Field
        label="Highlight"
        value={highlight}
        onChange={setHighlight}
        hint="Optional orange callout under the title on the listing."
      />
      <ImageUpload folder="services" value={coverUrl} onChange={setCoverUrl} />
      <StringListEditor
        label="Body"
        value={body}
        onChange={setBody}
        addLabel="Add paragraph"
      />
      <Field
        label="Sort order"
        type="number"
        value={sortOrder}
        onChange={setSortOrder}
      />
      <label className="flex items-center gap-3 text-sm text-foreground">
        <input
          type="checkbox"
          checked={published}
          onChange={(e) => setPublished(e.target.checked)}
          className="h-4 w-4 accent-violet"
        />
        Published (shown on /services)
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
          {pending ? "Saving…" : isEdit ? "Update service" : "Create service"}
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
