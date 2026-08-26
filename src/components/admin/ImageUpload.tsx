"use client";

import { useId, useState, type ChangeEvent } from "react";
import { createBrowserSupabase } from "@/lib/supabase/client";

type ImageUploadProps = {
  value?: string;
  onChange: (url: string) => void;
  folder: string;
};

const ACCEPT = "image/jpeg,image/png,image/webp,image/gif,image/svg+xml";

export default function ImageUpload({
  value,
  onChange,
  folder,
}: ImageUploadProps) {
  const inputId = useId();
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    setError(null);
    setUploading(true);

    try {
      // Large files should be optimized (compressed / resized) before upload.
      const safeName = file.name.replace(/[^a-zA-Z0-9._-]+/g, "-");
      const path = `${folder}/${crypto.randomUUID()}-${safeName}`;
      const supabase = createBrowserSupabase();

      const { error: uploadError } = await supabase.storage
        .from("media")
        .upload(path, file, {
          cacheControl: "3600",
          upsert: false,
          contentType: file.type || undefined,
        });

      if (uploadError) {
        setError(uploadError.message);
        return;
      }

      const {
        data: { publicUrl },
      } = supabase.storage.from("media").getPublicUrl(path);

      onChange(publicUrl);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div>
      <span className="mb-2 block text-xs uppercase tracking-[0.16em] text-muted">
        Image
      </span>
      {value ? (
        <div className="mb-4 overflow-hidden rounded-xl border border-edge bg-surface">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={value}
            alt="Uploaded preview"
            className="max-h-48 w-full object-contain p-4"
          />
        </div>
      ) : null}
      <label
        htmlFor={inputId}
        className={`inline-flex cursor-pointer rounded-full border border-edge px-4 py-2 text-sm transition-colors ${
          uploading
            ? "pointer-events-none opacity-60"
            : "text-foreground hover:bg-surface"
        }`}
      >
        {uploading ? "Uploading…" : value ? "Replace image" : "Upload image"}
      </label>
      <input
        id={inputId}
        type="file"
        accept={ACCEPT}
        onChange={onFile}
        disabled={uploading}
        className="sr-only"
      />
      {error ? (
        <p className="mt-3 text-sm text-orange" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
