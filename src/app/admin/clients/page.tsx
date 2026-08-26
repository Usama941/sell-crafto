import type { Metadata } from "next";
import { createServerSupabase } from "@/lib/supabase/server";
import ClientsManager from "@/components/admin/ClientsManager";
import type { Client } from "@/lib/types";

export const metadata: Metadata = {
  title: "Clients",
};

export const dynamic = "force-dynamic";

export default async function AdminClientsPage() {
  const supabase = await createServerSupabase();
  const { data, error } = await supabase
    .from("clients")
    .select("id, name, logo_url, sort_order, is_active, created_at, updated_at")
    .order("sort_order", { ascending: true });

  const clients = (data ?? []) as Client[];

  return (
    <div>
      <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-violet">
        Site
      </p>
      <h1 className="font-display text-3xl tracking-display text-foreground md:text-4xl">
        Clients
      </h1>
      <p className="mt-3 max-w-xl text-sm text-muted">
        Logos on the home page. Inactive clients stay in this list but are
        hidden on the site.
      </p>
      {error ? (
        <p className="mt-6 text-sm text-orange" role="alert">
          {error.message}
        </p>
      ) : null}
      <ClientsManager clients={clients} />
    </div>
  );
}
