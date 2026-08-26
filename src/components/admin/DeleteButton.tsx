"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function DeleteButton({
  id,
  onDelete,
}: {
  id: string;
  onDelete: (formData: FormData) => Promise<{ error?: string }>;
}) {
  const router = useRouter();
  const [pending, setPending] = useState(false);

  const onClick = async () => {
    if (!window.confirm("Delete this item?")) return;
    setPending(true);
    const formData = new FormData();
    formData.set("id", id);
    const result = await onDelete(formData);
    setPending(false);
    if (result.error) {
      window.alert(result.error);
      return;
    }
    router.refresh();
  };

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={pending}
      className="text-sm text-muted transition-colors hover:text-orange disabled:opacity-60"
    >
      {pending ? "Deleting…" : "Delete"}
    </button>
  );
}
