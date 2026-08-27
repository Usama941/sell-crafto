import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ServiceForm from "@/components/admin/ServiceForm";
import { createServerSupabase } from "@/lib/supabase/server";
import type { Service } from "@/lib/types";

export const metadata: Metadata = {
  title: "Edit service",
};

export const dynamic = "force-dynamic";

export default async function EditServicePage({
  params,
}: {
  params: { id: string };
}) {
  const supabase = await createServerSupabase();
  const { data } = await supabase
    .from("services")
    .select(
      "id, slug, title, summary, highlight, body, cover_url, sort_order, is_published, updated_at",
    )
    .eq("id", params.id)
    .maybeSingle();

  if (!data) notFound();

  const service = data as Service;

  return (
    <div>
      <Link
        href="/admin/services"
        className="text-sm text-muted transition-colors hover:text-foreground"
      >
        ← Services
      </Link>
      <p className="mb-3 mt-8 text-sm font-medium uppercase tracking-[0.2em] text-violet">
        Site
      </p>
      <h1 className="font-display text-3xl tracking-display text-foreground md:text-4xl">
        Edit service
      </h1>
      <p className="mt-3 max-w-xl text-sm text-muted">
        {service.title}
        {service.is_published ? " · Published" : " · Draft"}
      </p>
      <div className="mt-10">
        <ServiceForm service={service} />
      </div>
    </div>
  );
}
