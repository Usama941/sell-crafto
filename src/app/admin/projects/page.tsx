import type { Metadata } from "next";
import Link from "next/link";
import { createServerSupabase } from "@/lib/supabase/server";
import DeleteButton from "@/components/admin/DeleteButton";
import { deleteProject } from "./actions";

export const metadata: Metadata = {
  title: "Projects",
};

export const dynamic = "force-dynamic";

type ProjectRow = {
  id: string;
  slug: string;
  name: string;
  category: string;
  cover_url: string;
  sort_order: number;
  is_published: boolean;
};

export default async function AdminProjectsPage() {
  const supabase = await createServerSupabase();
  const { data, error } = await supabase
    .from("projects")
    .select("id, slug, name, category, cover_url, sort_order, is_published")
    .order("sort_order", { ascending: true });

  const projects = (data ?? []) as ProjectRow[];

  return (
    <div>
      <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-violet">
        Site
      </p>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl tracking-display text-foreground md:text-4xl">
            Projects
          </h1>
          <p className="mt-3 max-w-xl text-sm text-muted">
            Case studies on /work. Unpublished rows stay in this list.
          </p>
        </div>
        <Link
          href="/admin/projects/new"
          className="inline-flex items-center justify-center rounded-full bg-signature-gradient px-5 py-2.5 font-display text-sm font-semibold tracking-display text-off-white transition-opacity hover:opacity-90"
        >
          New project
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
              <th className="px-4 py-3 font-medium">Name</th>
              <th className="px-4 py-3 font-medium">Category</th>
              <th className="px-4 py-3 font-medium">Order</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium"> </th>
            </tr>
          </thead>
          <tbody>
            {projects.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-muted">
                  No projects yet.
                </td>
              </tr>
            ) : (
              projects.map((project) => (
                <tr
                  key={project.id}
                  className="border-b border-edge last:border-0"
                >
                  <td className="px-4 py-3">
                    {project.cover_url ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={project.cover_url}
                        alt=""
                        className="h-10 w-16 rounded object-cover"
                      />
                    ) : (
                      <span className="text-muted">—</span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <p className="text-foreground">{project.name}</p>
                    <p className="mt-0.5 text-xs text-muted">{project.slug}</p>
                  </td>
                  <td className="px-4 py-3 text-muted">{project.category || "—"}</td>
                  <td className="px-4 py-3 text-muted">{project.sort_order}</td>
                  <td className="px-4 py-3 text-muted">
                    {project.is_published ? "Published" : "Draft"}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <Link
                      href={`/admin/projects/${project.id}`}
                      className="mr-3 text-sm text-muted transition-colors hover:text-foreground"
                    >
                      Edit
                    </Link>
                    <DeleteButton id={project.id} onDelete={deleteProject} />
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
