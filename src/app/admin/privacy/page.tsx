import type { Metadata } from "next";
import { createServerSupabase } from "@/lib/supabase/server";
import PrivacyForm from "@/components/admin/PrivacyForm";

export const metadata: Metadata = {
  title: "Privacy",
};

export const dynamic = "force-dynamic";

function normalizeBody(body: unknown): string[] {
  if (Array.isArray(body)) return body.map(String);
  if (typeof body === "string") {
    const trimmed = body.trim();
    if (!trimmed) return [];
    try {
      const parsed = JSON.parse(trimmed) as unknown;
      if (Array.isArray(parsed)) return parsed.map(String);
    } catch {
      /* treat as a single paragraph */
    }
    return [trimmed];
  }
  return [];
}

export default async function AdminPrivacyPage() {
  const supabase = await createServerSupabase();
  const { data, error } = await supabase
    .from("pages")
    .select("title, subtitle, body")
    .eq("slug", "privacy")
    .maybeSingle();

  return (
    <div>
      <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-violet">
        Site
      </p>
      <h1 className="font-display text-3xl tracking-display text-foreground md:text-4xl">
        Privacy
      </h1>
      <p className="mt-3 max-w-xl text-sm text-muted">
        Content for /privacy. If no row exists yet, saving creates one.
      </p>
      {error ? (
        <p className="mt-6 text-sm text-orange" role="alert">
          {error.message}
        </p>
      ) : null}
      <div className="mt-10">
        <PrivacyForm
          title={data?.title ?? "Privacy policy"}
          subtitle={data?.subtitle ?? ""}
          body={normalizeBody(data?.body)}
        />
      </div>
    </div>
  );
}
