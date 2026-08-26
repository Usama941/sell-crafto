import type { Metadata } from "next";
import Field from "@/components/admin/Field";
import { createServerSupabase } from "@/lib/supabase/server";
import type { SiteSettings } from "@/lib/types";
import { updateSiteSettings } from "./actions";

export const metadata: Metadata = {
  title: "Contact",
};

export const dynamic = "force-dynamic";

const EMPTY: Omit<SiteSettings, "id"> = {
  email: "",
  phone: "",
  announcement: "",
  linkedin_url: "",
  instagram_url: "",
  x_url: "",
};

export default async function AdminContactPage({
  searchParams,
}: {
  searchParams: { saved?: string; error?: string };
}) {
  const supabase = await createServerSupabase();
  const { data } = await supabase
    .from("site_settings")
    .select(
      "email, phone, announcement, linkedin_url, instagram_url, x_url",
    )
    .eq("id", 1)
    .maybeSingle();

  const settings = data ?? EMPTY;

  return (
    <div className="max-w-xl">
      <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-violet">
        Site
      </p>
      <h1 className="font-display text-3xl tracking-display text-foreground md:text-4xl">
        Contact details
      </h1>
      <p className="mt-3 text-sm text-muted">
        Shown in the announcement bar, contact section, and footer.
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

      <form action={updateSiteSettings} className="mt-10 flex flex-col gap-6">
        <Field
          label="Email"
          name="email"
          type="email"
          defaultValue={settings.email}
          required
        />
        <Field
          label="Phone"
          name="phone"
          type="tel"
          defaultValue={settings.phone}
        />
        <Field
          label="Announcement"
          name="announcement"
          defaultValue={settings.announcement}
        />
        <Field
          label="LinkedIn URL"
          name="linkedin_url"
          type="url"
          defaultValue={settings.linkedin_url}
        />
        <Field
          label="Instagram URL"
          name="instagram_url"
          type="url"
          defaultValue={settings.instagram_url}
        />
        <Field
          label="X URL"
          name="x_url"
          type="url"
          defaultValue={settings.x_url}
        />
        <button
          type="submit"
          className="mt-2 inline-flex items-center justify-center self-start rounded-full bg-signature-gradient px-6 py-3 font-display text-sm font-semibold tracking-display text-off-white transition-opacity hover:opacity-90"
        >
          Save
        </button>
      </form>
    </div>
  );
}
