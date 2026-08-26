"use client";

type StringListEditorProps = {
  label: string;
  value: string[];
  onChange: (next: string[]) => void;
  addLabel?: string;
  placeholder?: string;
};

export default function StringListEditor({
  label,
  value,
  onChange,
  addLabel = "Add line",
  placeholder = "Write a paragraph…",
}: StringListEditorProps) {
  const items = value.length ? value : [""];

  const update = (index: number, text: string) => {
    const next = [...items];
    next[index] = text;
    onChange(next);
  };

  const add = () => onChange([...items, ""]);

  const remove = (index: number) => {
    const next = items.filter((_, i) => i !== index);
    onChange(next.length ? next : [""]);
  };

  const move = (index: number, dir: -1 | 1) => {
    const target = index + dir;
    if (target < 0 || target >= items.length) return;
    const next = [...items];
    const [row] = next.splice(index, 1);
    next.splice(target, 0, row);
    onChange(next);
  };

  return (
    <fieldset className="block">
      <legend className="mb-3 text-xs uppercase tracking-[0.16em] text-muted">
        {label}
      </legend>
      <ul className="flex flex-col gap-4">
        {items.map((item, index) => (
          <li key={index} className="flex gap-3">
            <label className="sr-only" htmlFor={`${label}-${index}`}>
              {label} line {index + 1}
            </label>
            <textarea
              id={`${label}-${index}`}
              value={item}
              onChange={(e) => update(index, e.target.value)}
              placeholder={placeholder}
              rows={3}
              className="min-w-0 flex-1 resize-y border-b border-edge bg-transparent py-2 text-base leading-relaxed text-foreground outline-none transition-colors placeholder:text-muted/50 focus:border-violet"
            />
            <div className="flex shrink-0 flex-col gap-1">
              <button
                type="button"
                onClick={() => move(index, -1)}
                disabled={index === 0}
                aria-label={`Move line ${index + 1} up`}
                className="px-2 py-1 text-xs text-muted transition-colors hover:text-foreground disabled:opacity-30"
              >
                Up
              </button>
              <button
                type="button"
                onClick={() => move(index, 1)}
                disabled={index === items.length - 1}
                aria-label={`Move line ${index + 1} down`}
                className="px-2 py-1 text-xs text-muted transition-colors hover:text-foreground disabled:opacity-30"
              >
                Down
              </button>
              <button
                type="button"
                onClick={() => remove(index)}
                aria-label={`Remove line ${index + 1}`}
                className="px-2 py-1 text-xs text-muted transition-colors hover:text-orange"
              >
                Remove
              </button>
            </div>
          </li>
        ))}
      </ul>
      <button
        type="button"
        onClick={add}
        className="mt-4 text-sm text-muted transition-colors hover:text-foreground"
      >
        + {addLabel}
      </button>
    </fieldset>
  );
}
