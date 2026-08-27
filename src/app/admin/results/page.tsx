import type { Metadata } from "next";
import { createServerSupabase } from "@/lib/supabase/server";
import ResultsSectionForm from "@/components/admin/ResultsSectionForm";
import StatsManager from "@/components/admin/StatsManager";
import type { Stat } from "@/lib/types";

export const metadata: Metadata = {
  title: "Results",
};

export const dynamic = "force-dynamic";

export default async function AdminResultsPage() {
  const supabase = await createServerSupabase();
  const [{ data: section, error: sectionError }, { data: rows, error: statsError }] =
    await Promise.all([
      supabase
        .from("sections")
        .select("eyebrow, heading")
        .eq("slug", "results")
        .maybeSingle(),
      supabase
        .from("stats")
        .select(
          "id, label, value, decimals, prefix, magnitude, unit, sort_order, updated_at",
        )
        .order("sort_order", { ascending: true }),
    ]);

  const stats = (rows ?? []) as Stat[];
  const error = sectionError?.message || statsError?.message;

  return (
    <div>
      <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-violet">
        Site
      </p>
      <h1 className="font-display text-3xl tracking-display text-foreground md:text-4xl">
        Results
      </h1>
      <p className="mt-3 max-w-xl text-sm text-muted">
        Home-page numbers and the “Proof in the numbers” heading.
      </p>
      {error ? (
        <p className="mt-6 text-sm text-orange" role="alert">
          {error}
        </p>
      ) : null}

      <div className="mt-10">
        <h2 className="mb-6 font-display text-xl tracking-display text-foreground">
          Section
        </h2>
        <ResultsSectionForm
          eyebrow={section?.eyebrow ?? "Results"}
          heading={section?.heading ?? "Proof in the numbers"}
        />
      </div>

      <StatsManager stats={stats} />
    </div>
  );
}
