"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createServerSupabase } from "@/lib/supabase/server";

export async function updateSiteSettings(formData: FormData) {
  const supabase = await createServerSupabase();

  const payload = {
    email: String(formData.get("email") ?? "").trim(),
    phone: String(formData.get("phone") ?? "").trim(),
    announcement: String(formData.get("announcement") ?? "").trim(),
    linkedin_url: String(formData.get("linkedin_url") ?? "").trim(),
    instagram_url: String(formData.get("instagram_url") ?? "").trim(),
    x_url: String(formData.get("x_url") ?? "").trim(),
  };

  const { error } = await supabase
    .from("site_settings")
    .upsert({ id: 1, ...payload });

  if (error) {
    redirect(
      `/admin/contact?error=${encodeURIComponent(error.message)}`,
    );
  }

  revalidatePath("/", "layout");
  revalidatePath("/contact");
  revalidatePath("/privacy");
  redirect("/admin/contact?saved=1");
}
