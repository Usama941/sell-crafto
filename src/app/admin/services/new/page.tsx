import type { Metadata } from "next";
import Link from "next/link";
import ServiceForm from "@/components/admin/ServiceForm";

export const metadata: Metadata = {
  title: "New service",
};

export default function NewServicePage() {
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
        New service
      </h1>
      <p className="mt-3 max-w-xl text-sm text-muted">
        Slug is generated from the title and stays editable.
      </p>
      <div className="mt-10">
        <ServiceForm />
      </div>
    </div>
  );
}
