import { createServerSupabase } from "@/lib/supabase/server";
import { formatDate } from "@/lib/utils";
import type { Subscriber } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function AdminSubscribersPage() {
  const supabase = await createServerSupabase();
  if (!supabase) return null;

  const { data } = await supabase
    .from("subscribers")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(500);

  const subscribers = (data ?? []) as Subscriber[];

  return (
    <div className="max-w-2xl">
      <header className="mb-8">
        <h1 className="text-2xl font-semibold tracking-tight">Subscribers</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {subscribers.length} newsletter subscribers.
        </p>
      </header>

      {subscribers.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border p-12 text-center text-sm text-muted-foreground">
          No subscribers yet.
        </div>
      ) : (
        <div className="overflow-hidden rounded-xl border border-border">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-card text-left text-xs uppercase tracking-wider text-muted-foreground">
                <th scope="col" className="px-4 py-3 font-medium">Email</th>
                <th scope="col" className="px-4 py-3 font-medium">Source</th>
                <th scope="col" className="px-4 py-3 font-medium">Joined</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {subscribers.map((sub) => (
                <tr key={sub.id}>
                  <td className="px-4 py-3">{sub.email}</td>
                  <td className="px-4 py-3 text-muted-foreground">
                    {sub.source ?? "—"}
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">
                    {formatDate(sub.created_at)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
