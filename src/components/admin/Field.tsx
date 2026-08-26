"use client";

import { useId, type InputHTMLAttributes } from "react";

const inputClassName =
  "w-full border-b border-edge bg-transparent py-3 text-base text-foreground outline-none transition-colors placeholder:text-muted/50 focus:border-violet disabled:opacity-60";

type FieldProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "onChange" | "className"
> & {
  label: string;
  value?: string;
  onChange?: (value: string) => void;
  hint?: string;
};

export default function Field({
  label,
  value,
  onChange,
  hint,
  id,
  ...rest
}: FieldProps) {
  const uid = useId();
  const inputId = id ?? uid;
  const hintId = hint ? `${inputId}-hint` : undefined;

  return (
    <label className="block" htmlFor={inputId}>
      <span className="mb-2 block text-xs uppercase tracking-[0.16em] text-muted">
        {label}
      </span>
      <input
        id={inputId}
        className={inputClassName}
        value={value}
        onChange={onChange ? (e) => onChange(e.target.value) : undefined}
        aria-describedby={hintId}
        {...rest}
      />
      {hint ? (
        <span id={hintId} className="mt-2 block text-xs text-muted">
          {hint}
        </span>
      ) : null}
    </label>
  );
}
