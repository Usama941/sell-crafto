"use server";

import { revalidatePath } from "next/cache";
import { createServerSupabase } from "@/lib/supabase/server";
import { slugify } from "@/lib/slug";
import type { ResultItem } from "@/lib/types";

function parseStringList(raw: FormDataEntryValue | null): string[] {
  try {
    const parsed = JSON.parse(String(raw ?? "[]")) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.map(String).map((s) => s.trim()).filter(Boolean);
  } catch {
    return [];
  }
}

function parseResults(raw: FormDataEntryValue | null): ResultItem[] {
  try {
    const parsed = JSON.parse(String(raw ?? "[]")) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed
      .map((row) => {
        const item = row as { label?: unknown; value?: unknown };
        return {
          label: String(item?.label ?? "").trim(),
          value: String(item?.value ?? "").trim(),
        };
      })
      .filter((row) => row.label || row.value);
  } catch {
    return [];
  }
}

function readProjectFields(formData: FormData) {
  const name = String(formData.get("name") ?? "").trim();
  const slug =
    String(formData.get("slug") ?? "").trim() || slugify(name);
  const sort_order = Number(formData.get("sort_order") ?? 0);

  return {
    name,
    slug,
    category: String(formData.get("category") ?? "").trim(),
    badge: String(formData.get("badge") ?? "").trim(),
    summary: String(formData.get("summary") ?? "").trim(),
    cover_url: String(formData.get("cover_url") ?? "").trim(),
    challenge: parseStringList(formData.get("challenge")),
    approach: parseStringList(formData.get("approach")),
    results: parseResults(formData.get("results")),
    quote_text: String(formData.get("quote_text") ?? "").trim() || null,
    quote_author: String(formData.get("quote_author") ?? "").trim() || null,
    sort_order: Number.isFinite(sort_order) ? sort_order : 0,
    is_published: formData.get("is_published") === "on",
  };
}

function revalidateProjectPages(slug?: string) {
  revalidatePath("/");
  revalidatePath("/work");
  revalidatePath("/work/[slug]", "page");
  if (slug) revalidatePath(`/work/${slug}`);
  revalidatePath("/admin/projects");
}

export async function createProject(
  formData: FormData,
): Promise<{ error?: string; id?: string }> {
  const fields = readProjectFields(formData);
  if (!fields.name) return { error: "Name is required." };
  if (!fields.slug) return { error: "Slug is required." };

  const supabase = await createServerSupabase();
  const { data, error } = await supabase
    .from("projects")
    .insert(fields)
    .select("id, slug")
    .single();

  if (error) return { error: error.message };
  revalidateProjectPages(data.slug);
  return { id: data.id };
}

export async function updateProject(
  formData: FormData,
): Promise<{ error?: string }> {
  const id = String(formData.get("id") ?? "").trim();
  if (!id) return { error: "Missing project id." };

  const fields = readProjectFields(formData);
  if (!fields.name) return { error: "Name is required." };
  if (!fields.slug) return { error: "Slug is required." };

  const supabase = await createServerSupabase();
  const { error } = await supabase.from("projects").update(fields).eq("id", id);

  if (error) return { error: error.message };
  revalidateProjectPages(fields.slug);
  return {};
}

export async function deleteProject(
  formData: FormData,
): Promise<{ error?: string }> {
  const id = String(formData.get("id") ?? "").trim();
  if (!id) return { error: "Missing project id." };

  const supabase = await createServerSupabase();
  const { data } = await supabase
    .from("projects")
    .select("slug")
    .eq("id", id)
    .maybeSingle();
  const { error } = await supabase.from("projects").delete().eq("id", id);

  if (error) return { error: error.message };
  revalidateProjectPages(data?.slug);
  return {};
}
