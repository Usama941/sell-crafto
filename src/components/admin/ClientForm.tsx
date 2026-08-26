"use client";

import { useState, type FormEvent } from "react";
import Field from "@/components/admin/Field";
import ImageUpload from "@/components/admin/ImageUpload";
import type { Client } from "@/lib/types";
import {
  createClient,
  updateClient,
} from "@/app/admin/clients/actions";

type ClientFormProps = {
  client?: Pick<
    Client,
    "id" | "name" | "logo_url" | "sort_order" | "is_active"
  >;
  onDone?: () => void;
};

export default function ClientForm({ client, onDone }: ClientFormProps) {
  const [logoUrl, setLogoUrl] = useState(client?.logo_url ?? "");
  const [name, setName] = useState(client?.name ?? "");
  const [sortOrder, setSortOrder] = useState(String(client?.sort_order ?? 0));
  const [active, setActive] = useState(client?.is_active ?? true);
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const [pending, setPending] = useState(false);

  const isEdit = Boolean(client?.id);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setSaved(false);
    setPending(true);

    const formData = new FormData();
    if (client?.id) formData.set("id", client.id);
    formData.set("name", name);
    formData.set("logo_url", logoUrl);
    formData.set("sort_order", sortOrder);
    if (active) formData.set("is_active", "on");

    const result = isEdit
      ? await updateClient(formData)
      : await createClient(formData);

    setPending(false);

    if (result.error) {
      setError(result.error);
      return;
    }

    setSaved(true);
    if (!isEdit) {
      setName("");
      setLogoUrl("");
      setSortOrder("0");
      setActive(true);
    }
    onDone?.();
  };

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-6">
      <Field
        label="Name"
        name="name"
        value={name}
        onChange={setName}
        required
      />
      <ImageUpload folder="clients" value={logoUrl} onChange={setLogoUrl} />
      <Field
        label="Sort order"
        name="sort_order"
        type="number"
        value={sortOrder}
        onChange={setSortOrder}
      />
      <label className="flex items-center gap-3 text-sm text-foreground">
        <input
          type="checkbox"
          name="is_active"
          checked={active}
          onChange={(e) => setActive(e.target.checked)}
          className="h-4 w-4 accent-violet"
        />
        Active (shown on the site)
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

      <button
        type="submit"
        disabled={pending}
        className="inline-flex items-center justify-center self-start rounded-full bg-signature-gradient px-6 py-3 font-display text-sm font-semibold tracking-display text-off-white transition-opacity hover:opacity-90 disabled:opacity-60"
      >
        {pending ? "Saving…" : isEdit ? "Update client" : "Add client"}
      </button>
    </form>
  );
}
