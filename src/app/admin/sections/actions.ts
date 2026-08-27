"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { SECTION_SLUGS } from "@/data/sections";
import { createServerSupabase } from "@/lib/supabase/server";

export async function updateSections(formData: FormData) {
  const supabase = await createServerSupabase();

  for (const slug of SECTION_SLUGS) {
    const payload = {
      slug,
      eyebrow: String(formData.get(`${slug}__eyebrow`) ?? "").trim(),
      heading: String(formData.get(`${slug}__heading`) ?? "").trim(),
      subheading: String(formData.get(`${slug}__subheading`) ?? "").trim(),
    };

    const { data: existing } = await supabase
      .from("sections")
      .select("slug")
      .eq("slug", slug)
      .maybeSingle();

    const { error } = existing?.slug
      ? await supabase.from("sections").update(payload).eq("slug", slug)
      : await supabase.from("sections").insert(payload);

    if (error) {
      redirect(
        `/admin/sections?error=${encodeURIComponent(error.message)}`,
      );
    }
  }

  revalidatePath("/", "layout");
  revalidatePath("/admin/sections");
  redirect("/admin/sections?saved=1");
}
