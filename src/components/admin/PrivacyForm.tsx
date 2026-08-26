"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Field from "@/components/admin/Field";
import StringListEditor from "@/components/admin/StringListEditor";
import { updatePrivacyPage } from "@/app/admin/privacy/actions";

type PrivacyFormProps = {
  title: string;
  subtitle: string;
  body: string[];
};

export default function PrivacyForm({
  title: initialTitle,
  subtitle: initialSubtitle,
  body: initialBody,
}: PrivacyFormProps) {
  const router = useRouter();
  const [title, setTitle] = useState(initialTitle);
  const [subtitle, setSubtitle] = useState(initialSubtitle);
  const [body, setBody] = useState<string[]>(
    initialBody.length ? initialBody : [""],
  );
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const [pending, setPending] = useState(false);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setSaved(false);
    setPending(true);

    const formData = new FormData();
    formData.set("title", title);
    formData.set("subtitle", subtitle);
    formData.set("body", JSON.stringify(body));

    const result = await updatePrivacyPage(formData);
    setPending(false);

    if (result.error) {
      setError(result.error);
      return;
    }

    setSaved(true);
    router.refresh();
  };

  return (
    <form onSubmit={onSubmit} className="flex max-w-2xl flex-col gap-6">
      <Field label="Title" value={title} onChange={setTitle} required />
      <Field label="Subtitle" value={subtitle} onChange={setSubtitle} />
      <StringListEditor
        label="Body"
        value={body}
        onChange={setBody}
        addLabel="Add paragraph"
      />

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

      <button
        type="submit"
        disabled={pending}
        className="inline-flex items-center justify-center self-start rounded-full bg-signature-gradient px-6 py-3 font-display text-sm font-semibold tracking-display text-off-white transition-opacity hover:opacity-90 disabled:opacity-60"
      >
        {pending ? "Saving…" : "Save"}
      </button>
    </form>
  );
}
