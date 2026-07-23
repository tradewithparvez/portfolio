import "server-only";
import { createServerSupabase } from "@/lib/supabase/server";

/**
 * Shared guard for every admin mutation: verifies the caller's session AND
 * role server-side before any data is touched. RLS is the second layer;
 * this is the first.
 */
export async function requireAdmin(): Promise<
  { ok: true } | { ok: false; message: string }
> {
  const supabase = await createServerSupabase();
  if (!supabase) return { ok: false, message: "Supabase is not configured." };

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { ok: false, message: "Not authenticated." };

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .maybeSingle();

  if (profile?.role !== "admin") {
    return { ok: false, message: "Not authorized." };
  }
  return { ok: true };
}
