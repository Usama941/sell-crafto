import type { Metadata } from "next";
import { redirect } from "next/navigation";
import LoginForm from "@/components/admin/LoginForm";
import { createServerSupabase } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Sign in",
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage() {
  const supabase = await createServerSupabase();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) {
    const { data: profile } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", user.id)
      .maybeSingle();
    if (profile?.role === "admin") {
      redirect("/admin");
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-6 py-16">
      <div className="w-full max-w-md rounded-xl border border-edge bg-surface p-8 md:p-10">
        <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-violet">
          Admin
        </p>
        <h1 className="font-display text-3xl tracking-display text-foreground md:text-4xl">
          Sign in
        </h1>
        <p className="mt-3 text-sm text-muted">
          Use your Sell Crafto admin account.
        </p>
        <div className="mt-8">
          <LoginForm />
        </div>
      </div>
    </div>
  );
}
