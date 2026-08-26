"use client";

import { useId, type TextareaHTMLAttributes } from "react";

const textareaClassName =
  "w-full resize-y border-b border-edge bg-transparent py-3 text-base leading-relaxed text-foreground outline-none transition-colors placeholder:text-muted/50 focus:border-violet disabled:opacity-60";

type TextareaProps = Omit<
  TextareaHTMLAttributes<HTMLTextAreaElement>,
  "onChange" | "className"
> & {
  label: string;
  value?: string;
  onChange?: (value: string) => void;
  hint?: string;
};

export default function Textarea({
  label,
  value,
  onChange,
  hint,
  id,
  rows = 5,
  ...rest
}: TextareaProps) {
  const uid = useId();
  const inputId = id ?? uid;
  const hintId = hint ? `${inputId}-hint` : undefined;

  return (
    <label className="block" htmlFor={inputId}>
      <span className="mb-2 block text-xs uppercase tracking-[0.16em] text-muted">
        {label}
      </span>
      <textarea
        id={inputId}
        className={textareaClassName}
        rows={rows}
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
