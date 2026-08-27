"use server";

import { revalidatePath } from "next/cache";
import { createServerSupabase } from "@/lib/supabase/server";

function revalidateResults() {
  revalidatePath("/");
  revalidatePath("/services");
  revalidatePath("/work");
  revalidatePath("/admin/results");
}

export async function updateResultsSection(
  formData: FormData,
): Promise<{ error?: string }> {
  const eyebrow = String(formData.get("eyebrow") ?? "").trim() || "Results";
  const heading =
    String(formData.get("heading") ?? "").trim() || "Proof in the numbers";

  const supabase = await createServerSupabase();
  const { data: existing } = await supabase
    .from("sections")
    .select("slug")
    .eq("slug", "results")
    .maybeSingle();

  const payload = {
    slug: "results",
    eyebrow,
    heading,
  };

  const { error } = existing?.slug
    ? await supabase.from("sections").update(payload).eq("slug", "results")
    : await supabase.from("sections").insert(payload);

  if (error) return { error: error.message };
  revalidateResults();
  return {};
}

function readStatFields(formData: FormData) {
  const value = Number(formData.get("value") ?? 0);
  const decimals = Number(formData.get("decimals") ?? 0);
  const sort_order = Number(formData.get("sort_order") ?? 0);

  return {
    label: String(formData.get("label") ?? "").trim(),
    value: Number.isFinite(value) ? value : 0,
    decimals: Number.isFinite(decimals) ? Math.max(0, Math.trunc(decimals)) : 0,
    prefix: String(formData.get("prefix") ?? ""),
    magnitude: String(formData.get("magnitude") ?? ""),
    unit: String(formData.get("unit") ?? ""),
    sort_order: Number.isFinite(sort_order) ? sort_order : 0,
  };
}

export async function createStat(
  formData: FormData,
): Promise<{ error?: string }> {
  const fields = readStatFields(formData);
  if (!fields.label) return { error: "Label is required." };

  const supabase = await createServerSupabase();
  const { error } = await supabase.from("stats").insert(fields);

  if (error) return { error: error.message };
  revalidateResults();
  return {};
}

export async function updateStat(
  formData: FormData,
): Promise<{ error?: string }> {
  const id = String(formData.get("id") ?? "").trim();
  if (!id) return { error: "Missing stat id." };

  const fields = readStatFields(formData);
  if (!fields.label) return { error: "Label is required." };

  const supabase = await createServerSupabase();
  const { error } = await supabase.from("stats").update(fields).eq("id", id);

  if (error) return { error: error.message };
  revalidateResults();
  return {};
}

export async function deleteStat(
  formData: FormData,
): Promise<{ error?: string }> {
  const id = String(formData.get("id") ?? "").trim();
  if (!id) return { error: "Missing stat id." };

  const supabase = await createServerSupabase();
  const { error } = await supabase.from("stats").delete().eq("id", id);

  if (error) return { error: error.message };
  revalidateResults();
  return {};
}
