import type { Metadata } from "next";
import Link from "next/link";
import { createServerSupabase } from "@/lib/supabase/server";
import DeleteButton from "@/components/admin/DeleteButton";
import { deleteService } from "./actions";

export const metadata: Metadata = {
  title: "Services",
};

export const dynamic = "force-dynamic";

type ServiceRow = {
  id: string;
  slug: string;
  title: string;
  cover_url: string | null;
  sort_order: number;
  is_published: boolean;
};

export default async function AdminServicesPage() {
  const supabase = await createServerSupabase();
  const { data, error } = await supabase
    .from("services")
    .select("id, slug, title, cover_url, sort_order, is_published")
    .order("sort_order", { ascending: true });

  const services = (data ?? []) as ServiceRow[];

  return (
    <div>
      <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-violet">
        Site
      </p>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl tracking-display text-foreground md:text-4xl">
            Services
          </h1>
          <p className="mt-3 max-w-xl text-sm text-muted">
            Shown on the home page and /services. Unpublished rows stay in this
            list.
          </p>
        </div>
        <Link
          href="/admin/services/new"
          className="inline-flex items-center justify-center rounded-full bg-signature-gradient px-5 py-2.5 font-display text-sm font-semibold tracking-display text-off-white transition-opacity hover:opacity-90"
        >
          New service
        </Link>
      </div>
      {error ? (
        <p className="mt-6 text-sm text-orange" role="alert">
          {error.message}
        </p>
      ) : null}

      <div className="mt-10 overflow-x-auto rounded-xl border border-edge">
        <table className="w-full min-w-[40rem] text-left text-sm">
          <thead className="border-b border-edge text-xs uppercase tracking-[0.14em] text-muted">
            <tr>
              <th className="px-4 py-3 font-medium">Cover</th>
              <th className="px-4 py-3 font-medium">Title</th>
              <th className="px-4 py-3 font-medium">Order</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium"> </th>
            </tr>
          </thead>
          <tbody>
            {services.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-muted">
                  No services yet.
                </td>
              </tr>
            ) : (
              services.map((service) => (
                <tr
                  key={service.id}
                  className="border-b border-edge last:border-0"
                >
                  <td className="px-4 py-3">
                    {service.cover_url ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={service.cover_url}
                        alt=""
                        className="h-10 w-16 rounded object-cover"
                      />
                    ) : (
                      <span className="text-muted">—</span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <p className="text-foreground">{service.title}</p>
                    <p className="mt-0.5 text-xs text-muted">{service.slug}</p>
                  </td>
                  <td className="px-4 py-3 text-muted">{service.sort_order}</td>
                  <td className="px-4 py-3 text-muted">
                    {service.is_published ? "Published" : "Draft"}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <Link
                      href={`/admin/services/${service.id}`}
                      className="mr-3 text-sm text-muted transition-colors hover:text-foreground"
                    >
                      Edit
                    </Link>
                    <DeleteButton id={service.id} onDelete={deleteService} />
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
