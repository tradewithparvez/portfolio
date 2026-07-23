import { createClient, type SupabaseClient } from "@supabase/supabase-js";

/**
 * Cookie-less anon client for public content reads in Server Components.
 * Because it never touches cookies, pages that use it stay statically
 * renderable and ISR-cacheable. Returns null when Supabase isn't configured
 * so callers can fall back to demo content.
 */
let client: SupabaseClient | null | undefined;

export function createPublicClient(): SupabaseClient | null {
  if (client !== undefined) return client;

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  client =
    url && key
      ? createClient(url, key, { auth: { persistSession: false } })
      : null;
  return client;
}
