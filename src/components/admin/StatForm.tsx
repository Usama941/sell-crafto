"use client";

import { useState, type FormEvent } from "react";
import Field from "@/components/admin/Field";
import type { Stat } from "@/lib/types";
import { createStat, updateStat } from "@/app/admin/results/actions";

type StatFormProps = {
  stat?: Stat;
  onDone?: () => void;
};

export default function StatForm({ stat, onDone }: StatFormProps) {
  const [label, setLabel] = useState(stat?.label ?? "");
  const [value, setValue] = useState(String(stat?.value ?? 0));
  const [decimals, setDecimals] = useState(String(stat?.decimals ?? 0));
  const [prefix, setPrefix] = useState(stat?.prefix ?? "");
  const [magnitude, setMagnitude] = useState(stat?.magnitude ?? "");
  const [unit, setUnit] = useState(stat?.unit ?? "");
  const [sortOrder, setSortOrder] = useState(String(stat?.sort_order ?? 0));
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const [pending, setPending] = useState(false);

  const isEdit = Boolean(stat?.id);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setSaved(false);
    setPending(true);

    const formData = new FormData();
    if (stat?.id) formData.set("id", stat.id);
    formData.set("label", label);
    formData.set("value", value);
    formData.set("decimals", decimals);
    formData.set("prefix", prefix);
    formData.set("magnitude", magnitude);
    formData.set("unit", unit);
    formData.set("sort_order", sortOrder);

    const result = isEdit
      ? await updateStat(formData)
      : await createStat(formData);

    setPending(false);

    if (result.error) {
      setError(result.error);
      return;
    }

    setSaved(true);
    if (!isEdit) {
      setLabel("");
      setValue("0");
      setDecimals("0");
      setPrefix("");
      setMagnitude("");
      setUnit("");
      setSortOrder("0");
    }
    onDone?.();
  };

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-6">
      <Field label="Label" value={label} onChange={setLabel} required />
      <div className="grid gap-6 sm:grid-cols-2">
        <Field
          label="Value"
          type="number"
          step="any"
          value={value}
          onChange={setValue}
          required
        />
        <Field
          label="Decimals"
          type="number"
          min="0"
          value={decimals}
          onChange={setDecimals}
        />
      </div>
      <div className="grid gap-6 sm:grid-cols-3">
        <Field
          label="Prefix"
          value={prefix}
          onChange={setPrefix}
          placeholder="$"
        />
        <Field
          label="Magnitude"
          value={magnitude}
          onChange={setMagnitude}
          placeholder="k / M"
        />
        <Field
          label="Unit"
          value={unit}
          onChange={setUnit}
          placeholder="x / +"
        />
      </div>
      <Field
        label="Sort order"
        type="number"
        value={sortOrder}
        onChange={setSortOrder}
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
        {pending ? "Saving…" : isEdit ? "Update stat" : "Add stat"}
      </button>
    </form>
  );
}
