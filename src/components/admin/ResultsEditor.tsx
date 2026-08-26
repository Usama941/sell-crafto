"use client";

import type { ResultItem } from "@/lib/types";

type ResultsEditorProps = {
  label?: string;
  value: ResultItem[];
  onChange: (next: ResultItem[]) => void;
};

export default function ResultsEditor({
  label = "Results",
  value,
  onChange,
}: ResultsEditorProps) {
  const rows = value.length ? value : [{ label: "", value: "" }];

  const update = (index: number, patch: Partial<ResultItem>) => {
    const next = rows.map((row, i) =>
      i === index ? { ...row, ...patch } : row,
    );
    onChange(next);
  };

  const add = () => onChange([...rows, { label: "", value: "" }]);

  const remove = (index: number) => {
    const next = rows.filter((_, i) => i !== index);
    onChange(next.length ? next : [{ label: "", value: "" }]);
  };

  return (
    <fieldset className="block">
      <legend className="mb-3 text-xs uppercase tracking-[0.16em] text-muted">
        {label}
      </legend>
      <ul className="flex flex-col gap-4">
        {rows.map((row, index) => (
          <li
            key={index}
            className="grid grid-cols-[1fr_1fr_auto] items-end gap-4"
          >
            <label className="block min-w-0">
              <span className="mb-2 block text-xs uppercase tracking-[0.16em] text-muted">
                Value
              </span>
              <input
                type="text"
                value={row.value}
                onChange={(e) => update(index, { value: e.target.value })}
                placeholder="+240%"
                className="w-full border-b border-edge bg-transparent py-2 text-base text-foreground outline-none transition-colors placeholder:text-muted/50 focus:border-violet"
              />
            </label>
            <label className="block min-w-0">
              <span className="mb-2 block text-xs uppercase tracking-[0.16em] text-muted">
                Label
              </span>
              <input
                type="text"
                value={row.label}
                onChange={(e) => update(index, { label: e.target.value })}
                placeholder="sales in 90 days"
                className="w-full border-b border-edge bg-transparent py-2 text-base text-foreground outline-none transition-colors placeholder:text-muted/50 focus:border-violet"
              />
            </label>
            <button
              type="button"
              onClick={() => remove(index)}
              aria-label={`Remove result ${index + 1}`}
              className="mb-2 px-2 py-1 text-xs text-muted transition-colors hover:text-orange"
            >
              Remove
            </button>
          </li>
        ))}
      </ul>
      <button
        type="button"
        onClick={add}
        className="mt-4 text-sm text-muted transition-colors hover:text-foreground"
      >
        + Add result
      </button>
    </fieldset>
  );
}
