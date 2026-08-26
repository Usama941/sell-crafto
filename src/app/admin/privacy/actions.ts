"use server";

import { revalidatePath } from "next/cache";
import { createServerSupabase } from "@/lib/supabase/server";

function parseStringList(raw: FormDataEntryValue | null): string[] {
  try {
    const parsed = JSON.parse(String(raw ?? "[]")) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.map(String).map((s) => s.trim()).filter(Boolean);
  } catch {
    return [];
  }
}

export async function updatePrivacyPage(
  formData: FormData,
): Promise<{ error?: string }> {
  const title = String(formData.get("title") ?? "").trim();
  const subtitle = String(formData.get("subtitle") ?? "").trim() || null;
  const body = parseStringList(formData.get("body"));

  if (!title) return { error: "Title is required." };

  const supabase = await createServerSupabase();
  const { data: existing } = await supabase
    .from("pages")
    .select("slug")
    .eq("slug", "privacy")
    .maybeSingle();

  const payload = {
    slug: "privacy",
    title,
    subtitle,
    body,
  };

  const { error } = existing?.slug
    ? await supabase.from("pages").update(payload).eq("slug", "privacy")
    : await supabase.from("pages").insert(payload);

  if (error) return { error: error.message };

  revalidatePath("/privacy");
  revalidatePath("/admin/privacy");
  return {};
}
