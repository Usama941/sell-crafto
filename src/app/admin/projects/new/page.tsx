import type { Metadata } from "next";
import Link from "next/link";
import ProjectForm from "@/components/admin/ProjectForm";

export const metadata: Metadata = {
  title: "New project",
};

export default function NewProjectPage() {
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
        New project
      </h1>
      <p className="mt-3 max-w-xl text-sm text-muted">
        Case study fields. Slug is generated from the name and stays editable.
      </p>
      <div className="mt-10">
        <ProjectForm />
      </div>
    </div>
  );
}
