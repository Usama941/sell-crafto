"use server";

import { revalidatePath } from "next/cache";
import { createServerSupabase } from "@/lib/supabase/server";
import { slugify } from "@/lib/slug";

function parseStringList(raw: FormDataEntryValue | null): string[] {
  try {
    const parsed = JSON.parse(String(raw ?? "[]")) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.map(String).map((s) => s.trim()).filter(Boolean);
  } catch {
    return [];
  }
}

function readServiceFields(formData: FormData) {
  const title = String(formData.get("title") ?? "").trim();
  const slug =
    String(formData.get("slug") ?? "").trim() || slugify(title);
  const sort_order = Number(formData.get("sort_order") ?? 0);

  return {
    title,
    slug,
    summary: String(formData.get("summary") ?? "").trim(),
    highlight: String(formData.get("highlight") ?? "").trim() || null,
    cover_url: String(formData.get("cover_url") ?? "").trim() || null,
    body: parseStringList(formData.get("body")),
    sort_order: Number.isFinite(sort_order) ? sort_order : 0,
    is_published: formData.get("is_published") === "on",
  };
}

function revalidateServicePages(slug?: string) {
  revalidatePath("/");
  revalidatePath("/services");
  revalidatePath("/services/[slug]", "page");
  if (slug) revalidatePath(`/services/${slug}`);
  revalidatePath("/admin/services");
}

export async function createService(
  formData: FormData,
): Promise<{ error?: string; id?: string }> {
  const fields = readServiceFields(formData);
  if (!fields.title) return { error: "Title is required." };
  if (!fields.slug) return { error: "Slug is required." };

  const supabase = await createServerSupabase();
  const { data, error } = await supabase
    .from("services")
    .insert(fields)
    .select("id, slug")
    .single();

  if (error) return { error: error.message };
  revalidateServicePages(data.slug);
  return { id: data.id };
}

export async function updateService(
  formData: FormData,
): Promise<{ error?: string }> {
  const id = String(formData.get("id") ?? "").trim();
  if (!id) return { error: "Missing service id." };

  const fields = readServiceFields(formData);
  if (!fields.title) return { error: "Title is required." };
  if (!fields.slug) return { error: "Slug is required." };

  const supabase = await createServerSupabase();
  const { error } = await supabase.from("services").update(fields).eq("id", id);

  if (error) return { error: error.message };
  revalidateServicePages(fields.slug);
  return {};
}

export async function deleteService(
  formData: FormData,
): Promise<{ error?: string }> {
  const id = String(formData.get("id") ?? "").trim();
  if (!id) return { error: "Missing service id." };

  const supabase = await createServerSupabase();
  const { data } = await supabase
    .from("services")
    .select("slug")
    .eq("id", id)
    .maybeSingle();
  const { error } = await supabase.from("services").delete().eq("id", id);

  if (error) return { error: error.message };
  revalidateServicePages(data?.slug);
  return {};
}
