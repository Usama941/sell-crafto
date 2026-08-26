import type { Metadata } from "next";
import Link from "next/link";
import { createServerSupabase } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Dashboard",
};

type CountCard = {
  label: string;
  href: string;
  count: number;
};

async function countRows(
  supabase: Awaited<ReturnType<typeof createServerSupabase>>,
  table: string,
) {
  const { count, error } = await supabase
    .from(table)
    .select("*", { count: "exact", head: true });

  if (error) return 0;
  return count ?? 0;
}

export default async function AdminDashboardPage() {
  const supabase = await createServerSupabase();

  const [clients, projects, posts] = await Promise.all([
    countRows(supabase, "clients"),
    countRows(supabase, "projects"),
    countRows(supabase, "posts"),
  ]);

  const cards: CountCard[] = [
    { label: "Clients", href: "/admin/clients", count: clients },
    { label: "Projects", href: "/admin/projects", count: projects },
    { label: "Blog posts", href: "/admin/blog", count: posts },
  ];

  return (
    <div>
      <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-violet">
        Overview
      </p>
      <h1 className="font-display text-3xl tracking-display text-foreground md:text-4xl">
        Dashboard
      </h1>
      <p className="mt-3 max-w-xl text-sm text-muted md:text-base">
        Manage site content. Counts reflect rows currently in Supabase.
      </p>

      <ul className="mt-10 grid gap-4 sm:grid-cols-3">
        {cards.map((card) => (
          <li key={card.href}>
            <Link
              href={card.href}
              className="block rounded-xl border border-edge bg-surface p-6 transition-opacity hover:opacity-90"
            >
              <p className="text-xs uppercase tracking-[0.16em] text-muted">
                {card.label}
              </p>
              <p className="mt-3 font-display text-4xl tracking-display text-foreground">
                {card.count}
              </p>
              <p className="mt-4 text-sm text-muted">Manage →</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
