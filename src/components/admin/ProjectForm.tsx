"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Field from "@/components/admin/Field";
import Textarea from "@/components/admin/Textarea";
import ImageUpload from "@/components/admin/ImageUpload";
import StringListEditor from "@/components/admin/StringListEditor";
import ResultsEditor from "@/components/admin/ResultsEditor";
import { slugify } from "@/lib/slug";
import type { Project, ResultItem } from "@/lib/types";
import {
  createProject,
  updateProject,
  deleteProject,
} from "@/app/admin/projects/actions";

type ProjectFormProps = {
  project?: Project;
};

function asStringList(value: unknown): string[] {
  if (Array.isArray(value) && value.length) return value.map(String);
  return [""];
}

function asResults(value: unknown): ResultItem[] {
  if (Array.isArray(value) && value.length) {
    return value.map((row) => {
      const item = row as { label?: unknown; value?: unknown };
      return {
        label: String(item?.label ?? ""),
        value: String(item?.value ?? ""),
      };
    });
  }
  return [{ label: "", value: "" }];
}

export default function ProjectForm({ project }: ProjectFormProps) {
  const router = useRouter();
  const isEdit = Boolean(project?.id);

  const [name, setName] = useState(project?.name ?? "");
  const [slug, setSlug] = useState(project?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(Boolean(project?.slug));
  const [category, setCategory] = useState(project?.category ?? "");
  const [badge, setBadge] = useState(project?.badge ?? "");
  const [summary, setSummary] = useState(project?.summary ?? "");
  const [coverUrl, setCoverUrl] = useState(project?.cover_url ?? "");
  const [challenge, setChallenge] = useState<string[]>(
    asStringList(project?.challenge),
  );
  const [approach, setApproach] = useState<string[]>(
    asStringList(project?.approach),
  );
  const [results, setResults] = useState<ResultItem[]>(
    asResults(project?.results),
  );
  const [quoteText, setQuoteText] = useState(project?.quote_text ?? "");
  const [quoteAuthor, setQuoteAuthor] = useState(project?.quote_author ?? "");
  const [sortOrder, setSortOrder] = useState(String(project?.sort_order ?? 0));
  const [published, setPublished] = useState(project?.is_published ?? false);
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const [pending, setPending] = useState(false);

  const onNameChange = (value: string) => {
    setName(value);
    if (!slugTouched) setSlug(slugify(value));
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setSaved(false);
    setPending(true);

    const formData = new FormData();
    if (project?.id) formData.set("id", project.id);
    formData.set("name", name);
    formData.set("slug", slug);
    formData.set("category", category);
    formData.set("badge", badge);
    formData.set("summary", summary);
    formData.set("cover_url", coverUrl);
    formData.set("challenge", JSON.stringify(challenge));
    formData.set("approach", JSON.stringify(approach));
    formData.set("results", JSON.stringify(results));
    formData.set("quote_text", quoteText);
    formData.set("quote_author", quoteAuthor);
    formData.set("sort_order", sortOrder);
    if (published) formData.set("is_published", "on");

    const result: { error?: string; id?: string } = isEdit
      ? await updateProject(formData)
      : await createProject(formData);

    setPending(false);
    if (result.error) {
      setError(result.error);
      return;
    }

    setSaved(true);
    if (!isEdit && result.id) {
      router.replace(`/admin/projects/${result.id}`);
      router.refresh();
    } else {
      router.refresh();
    }
  };

  const onDelete = async () => {
    if (!project?.id) return;
    if (!window.confirm("Delete this project?")) return;
    const formData = new FormData();
    formData.set("id", project.id);
    const result = await deleteProject(formData);
    if (result.error) {
      setError(result.error);
      return;
    }
    router.replace("/admin/projects");
    router.refresh();
  };

  return (
    <form onSubmit={onSubmit} className="flex max-w-2xl flex-col gap-6">
      <Field label="Name" value={name} onChange={onNameChange} required />
      <Field
        label="Slug"
        value={slug}
        onChange={(value) => {
          setSlugTouched(true);
          setSlug(value);
        }}
        hint="Auto-generated from the name; you can edit it."
        required
      />
      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Category" value={category} onChange={setCategory} />
        <Field label="Badge" value={badge} onChange={setBadge} />
      </div>
      <Textarea label="Summary" value={summary} onChange={setSummary} rows={3} />
      <ImageUpload folder="projects" value={coverUrl} onChange={setCoverUrl} />
      <StringListEditor
        label="Challenge"
        value={challenge}
        onChange={setChallenge}
        addLabel="Add paragraph"
      />
      <StringListEditor
        label="Approach"
        value={approach}
        onChange={setApproach}
        addLabel="Add paragraph"
      />
      <ResultsEditor value={results} onChange={setResults} />
      <Textarea
        label="Quote"
        value={quoteText}
        onChange={setQuoteText}
        rows={3}
      />
      <Field label="Quote author" value={quoteAuthor} onChange={setQuoteAuthor} />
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
        Published (shown on /work)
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
          {pending ? "Saving…" : isEdit ? "Update project" : "Create project"}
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
