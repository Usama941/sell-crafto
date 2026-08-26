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

function readPostFields(formData: FormData) {
  const title = String(formData.get("title") ?? "").trim();
  const slug =
    String(formData.get("slug") ?? "").trim() || slugify(title);
  const is_published = formData.get("is_published") === "on";
  const publishedRaw = String(formData.get("published_at") ?? "").trim();

  let published_at: string | null = null;
  if (publishedRaw) {
    published_at = new Date(publishedRaw).toISOString();
  } else if (is_published) {
    published_at = new Date().toISOString();
  }

  return {
    title,
    slug,
    excerpt: String(formData.get("excerpt") ?? "").trim(),
    category: String(formData.get("category") ?? "").trim(),
    cover_url: String(formData.get("cover_url") ?? "").trim() || null,
    body: parseStringList(formData.get("body")),
    reading_time: String(formData.get("reading_time") ?? "").trim(),
    is_published,
    published_at,
  };
}

function revalidatePostPages(slug?: string) {
  revalidatePath("/blog");
  revalidatePath("/blog/[slug]", "page");
  if (slug) revalidatePath(`/blog/${slug}`);
  revalidatePath("/admin/blog");
}

export async function createPost(
  formData: FormData,
): Promise<{ error?: string; id?: string }> {
  const fields = readPostFields(formData);
  if (!fields.title) return { error: "Title is required." };
  if (!fields.slug) return { error: "Slug is required." };

  const supabase = await createServerSupabase();
  const { data, error } = await supabase
    .from("posts")
    .insert(fields)
    .select("id, slug")
    .single();

  if (error) return { error: error.message };
  revalidatePostPages(data.slug);
  return { id: data.id };
}

export async function updatePost(
  formData: FormData,
): Promise<{ error?: string }> {
  const id = String(formData.get("id") ?? "").trim();
  if (!id) return { error: "Missing post id." };

  const fields = readPostFields(formData);
  if (!fields.title) return { error: "Title is required." };
  if (!fields.slug) return { error: "Slug is required." };

  const supabase = await createServerSupabase();
  const { error } = await supabase.from("posts").update(fields).eq("id", id);

  if (error) return { error: error.message };
  revalidatePostPages(fields.slug);
  return {};
}

export async function deletePost(
  formData: FormData,
): Promise<{ error?: string }> {
  const id = String(formData.get("id") ?? "").trim();
  if (!id) return { error: "Missing post id." };

  const supabase = await createServerSupabase();
  const { data } = await supabase
    .from("posts")
    .select("slug")
    .eq("id", id)
    .maybeSingle();
  const { error } = await supabase.from("posts").delete().eq("id", id);

  if (error) return { error: error.message };
  revalidatePostPages(data?.slug);
  return {};
}
