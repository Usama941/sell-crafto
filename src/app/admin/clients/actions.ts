"use server";

import { revalidatePath } from "next/cache";
import { createServerSupabase } from "@/lib/supabase/server";

function readClientFields(formData: FormData) {
  const name = String(formData.get("name") ?? "").trim();
  const logo_url = String(formData.get("logo_url") ?? "").trim();
  const sort_order = Number(formData.get("sort_order") ?? 0);
  const is_active = formData.get("is_active") === "on";

  return {
    name,
    logo_url,
    sort_order: Number.isFinite(sort_order) ? sort_order : 0,
    is_active,
  };
}

function revalidateClientPages() {
  revalidatePath("/");
  revalidatePath("/about");
  revalidatePath("/admin/clients");
}

export async function createClient(
  formData: FormData,
): Promise<{ error?: string }> {
  const fields = readClientFields(formData);
  if (!fields.name) return { error: "Name is required." };
  if (!fields.logo_url) return { error: "Upload a logo first." };

  const supabase = await createServerSupabase();
  const { error } = await supabase.from("clients").insert(fields);

  if (error) return { error: error.message };
  revalidateClientPages();
  return {};
}

export async function updateClient(
  formData: FormData,
): Promise<{ error?: string }> {
  const id = String(formData.get("id") ?? "").trim();
  if (!id) return { error: "Missing client id." };

  const fields = readClientFields(formData);
  if (!fields.name) return { error: "Name is required." };
  if (!fields.logo_url) return { error: "Upload a logo first." };

  const supabase = await createServerSupabase();
  const { error } = await supabase.from("clients").update(fields).eq("id", id);

  if (error) return { error: error.message };
  revalidateClientPages();
  return {};
}

export async function deleteClient(
  formData: FormData,
): Promise<{ error?: string }> {
  const id = String(formData.get("id") ?? "").trim();
  if (!id) return { error: "Missing client id." };

  const supabase = await createServerSupabase();
  const { error } = await supabase.from("clients").delete().eq("id", id);

  if (error) return { error: error.message };
  revalidateClientPages();
  return {};
}
