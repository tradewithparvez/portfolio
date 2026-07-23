import { redirect } from "next/navigation";
import { AlertTriangle } from "lucide-react";
import { AdminSidebar } from "@/components/admin/sidebar";
import { createServerSupabase } from "@/lib/supabase/server";

// Auth reads cookies — this whole subtree is dynamic by nature.
export const dynamic = "force-dynamic";

/**
 * Second line of defense after middleware: verifies the session AND the
 * admin role from the profiles table before rendering anything.
 */
export default async function AdminLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const supabase = await createServerSupabase();

  if (!supabase) {
    return (
      <div className="flex min-h-dvh items-center justify-center px-6">
        <div className="glass max-w-md rounded-2xl p-8 text-center">
          <AlertTriangle className="mx-auto size-8 text-gold" aria-hidden />
          <h1 className="mt-4 text-lg font-semibold">Supabase not configured</h1>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Copy <code className="font-mono text-foreground">.env.example</code>{" "}
            to <code className="font-mono text-foreground">.env.local</code>,
            add your Supabase project keys and run the migrations in{" "}
            <code className="font-mono text-foreground">supabase/migrations</code>.
            See the README for the full setup guide.
          </p>
        </div>
      </div>
    );
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");

  const { data: profile } = await supabase
    .from("profiles")
    .select("role, full_name, email")
    .eq("id", user.id)
    .maybeSingle();

  if (profile?.role !== "admin") {
    return (
      <div className="flex min-h-dvh items-center justify-center px-6">
        <div className="glass max-w-md rounded-2xl p-8 text-center">
          <AlertTriangle className="mx-auto size-8 text-loss" aria-hidden />
          <h1 className="mt-4 text-lg font-semibold">Access denied</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            This account doesn't have admin privileges. Promote it by setting{" "}
            <code className="font-mono text-foreground">role = 'admin'</code> on
            your row in the <code className="font-mono">profiles</code> table.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-dvh">
      <AdminSidebar userEmail={profile.email ?? user.email ?? ""} />
      <main className="flex-1 overflow-x-hidden p-6 lg:p-10">{children}</main>
    </div>
  );
}
