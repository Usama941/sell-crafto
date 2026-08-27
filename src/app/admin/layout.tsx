import type { Metadata } from "next";
import Link from "next/link";
import { createServerSupabase } from "@/lib/supabase/server";
import SignOutButton from "@/components/admin/SignOutButton";

export const metadata: Metadata = {
  title: {
    default: "Admin",
    template: "%s · Admin",
  },
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

const NAV = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/sections", label: "Sections / Headings" },
  { href: "/admin/contact", label: "Contact" },
  { href: "/admin/clients", label: "Clients" },
  { href: "/admin/services", label: "Services" },
  { href: "/admin/results", label: "Results" },
  { href: "/admin/projects", label: "Projects" },
  { href: "/admin/blog", label: "Blog" },
  { href: "/admin/privacy", label: "Privacy" },
] as const;

export default async function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const supabase = await createServerSupabase();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return <>{children}</>;
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .maybeSingle();

  if (profile?.role !== "admin") {
    return (
      <div className="flex min-h-screen items-center justify-center px-6">
        <div className="w-full max-w-md rounded-xl border border-edge bg-surface p-8 text-center">
          <h1 className="font-display text-2xl tracking-display text-foreground">
            Not authorized
          </h1>
          <p className="mt-3 text-sm text-muted">
            This account does not have admin access.
          </p>
          <div className="mt-8">
            <SignOutButton className="inline-flex rounded-full border border-edge px-5 py-2.5 text-sm text-foreground transition-colors hover:bg-background" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-background text-foreground">
      <aside className="flex w-56 shrink-0 flex-col border-r border-edge bg-surface px-5 py-8 md:w-64">
        <Link
          href="/admin"
          className="font-display text-lg tracking-display text-foreground"
        >
          Sell Crafto
        </Link>
        <p className="mt-1 text-xs uppercase tracking-[0.16em] text-muted">
          Admin
        </p>
        <nav className="mt-10 flex flex-col gap-3" aria-label="Admin">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-muted transition-colors hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="mt-auto pt-10">
          <SignOutButton />
        </div>
      </aside>
      <div className="min-w-0 flex-1 px-6 py-8 md:px-10 md:py-10">{children}</div>
    </div>
  );
}
