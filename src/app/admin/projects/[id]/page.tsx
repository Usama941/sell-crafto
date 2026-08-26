import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProjectForm from "@/components/admin/ProjectForm";
import { createServerSupabase } from "@/lib/supabase/server";
import type { Project } from "@/lib/types";

export const metadata: Metadata = {
  title: "Edit project",
};

export const dynamic = "force-dynamic";

export default async function EditProjectPage({
  params,
}: {
  params: { id: string };
}) {
  const supabase = await createServerSupabase();
  const { data } = await supabase
    .from("projects")
    .select(
      "id, slug, name, category, badge, cover_url, summary, challenge, approach, results, quote_text, quote_author, is_published, sort_order, created_at",
    )
    .eq("id", params.id)
    .maybeSingle();

  if (!data) notFound();

  const project = data as Project;

  return (
    <div>
      <Link
        href="/admin/projects"
        className="text-sm text-muted transition-colors hover:text-foreground"
      >
        ← Projects
      </Link>
      <p className="mb-3 mt-8 text-sm font-medium uppercase tracking-[0.2em] text-violet">
        Site
      </p>
      <h1 className="font-display text-3xl tracking-display text-foreground md:text-4xl">
        Edit project
      </h1>
      <p className="mt-3 max-w-xl text-sm text-muted">
        {project.name}
        {project.is_published ? " · Published" : " · Draft"}
      </p>
      <div className="mt-10">
        <ProjectForm project={project} />
      </div>
    </div>
  );
}
