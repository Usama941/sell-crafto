import type { Metadata } from "next";
import Field from "@/components/admin/Field";
import Textarea from "@/components/admin/Textarea";
import { FALLBACK_SECTIONS, SECTION_LABELS, SECTION_SLUGS } from "@/data/sections";
import { createServerSupabase } from "@/lib/supabase/server";
import type { Section } from "@/lib/types";
import { updateSections } from "./actions";

export const metadata: Metadata = {
  title: "Sections / Headings",
};

export const dynamic = "force-dynamic";

export default async function AdminSectionsPage({
  searchParams,
}: {
  searchParams: { saved?: string; error?: string };
}) {
  const supabase = await createServerSupabase();
  const { data, error } = await supabase
    .from("sections")
    .select("slug, eyebrow, heading, subheading")
    .in("slug", [...SECTION_SLUGS]);

  const rows = new Map(
    ((data ?? []) as Pick<Section, "slug" | "eyebrow" | "heading" | "subheading">[]).map(
      (row) => [row.slug, row],
    ),
  );

  return (
    <div className="max-w-2xl">
      <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-violet">
        Site
      </p>
      <h1 className="font-display text-3xl tracking-display text-foreground md:text-4xl">
        Sections / Headings
      </h1>
      <p className="mt-3 text-sm text-muted">
        Eyebrow, heading, and subheading for each front-end section. Empty
        fields fall back to the current site copy.
      </p>

      {searchParams.saved ? (
        <p
          className="mt-6 rounded-xl border border-edge bg-surface px-4 py-3 text-sm text-foreground"
          role="status"
        >
          Saved.
        </p>
      ) : null}
      {searchParams.error ? (
        <p className="mt-6 text-sm text-orange" role="alert">
          {searchParams.error}
        </p>
      ) : null}
      {error ? (
        <p className="mt-6 text-sm text-orange" role="alert">
          {error.message}
        </p>
      ) : null}

      <form action={updateSections} className="mt-10 flex flex-col gap-12">
        {SECTION_SLUGS.map((slug) => {
          const fallback = FALLBACK_SECTIONS[slug];
          const row = rows.get(slug);
          const eyebrow = row?.eyebrow?.trim() || fallback.eyebrow;
          const heading = row?.heading?.trim() || fallback.heading;
          const subheading = row?.subheading?.trim() || fallback.subheading;

          return (
            <fieldset key={slug} className="border-t border-edge pt-8">
              <legend className="mb-6 font-display text-xl tracking-display text-foreground">
                {SECTION_LABELS[slug]}
              </legend>
              <div className="flex flex-col gap-6">
                <Field
                  label="Eyebrow"
                  name={`${slug}__eyebrow`}
                  defaultValue={eyebrow}
                />
                <Field
                  label="Heading"
                  name={`${slug}__heading`}
                  defaultValue={heading}
                  required
                />
                <Textarea
                  label="Subheading"
                  name={`${slug}__subheading`}
                  rows={3}
                  defaultValue={subheading}
                />
              </div>
            </fieldset>
          );
        })}

        <button
          type="submit"
          className="inline-flex items-center justify-center self-start rounded-full bg-signature-gradient px-6 py-3 font-display text-sm font-semibold tracking-display text-off-white transition-opacity hover:opacity-90"
        >
          Save headings
        </button>
      </form>
    </div>
  );
}
