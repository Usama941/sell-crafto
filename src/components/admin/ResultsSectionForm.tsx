"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Field from "@/components/admin/Field";
import { updateResultsSection } from "@/app/admin/results/actions";

type ResultsSectionFormProps = {
  eyebrow: string;
  heading: string;
};

export default function ResultsSectionForm({
  eyebrow: initialEyebrow,
  heading: initialHeading,
}: ResultsSectionFormProps) {
  const router = useRouter();
  const [eyebrow, setEyebrow] = useState(initialEyebrow);
  const [heading, setHeading] = useState(initialHeading);
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const [pending, setPending] = useState(false);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setSaved(false);
    setPending(true);

    const formData = new FormData();
    formData.set("eyebrow", eyebrow);
    formData.set("heading", heading);

    const result = await updateResultsSection(formData);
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
      <Field label="Eyebrow" value={eyebrow} onChange={setEyebrow} />
      <Field label="Heading" value={heading} onChange={setHeading} required />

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
        {pending ? "Saving…" : "Save section"}
      </button>
    </form>
  );
}
