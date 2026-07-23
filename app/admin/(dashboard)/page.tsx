import Link from "next/link";
import {
  ArrowRight,
  Inbox,
  LineChart,
  Mail,
  Target,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { createServerSupabase } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

type AdminClient = NonNullable<Awaited<ReturnType<typeof createServerSupabase>>>;

async function getCount(
  supabase: AdminClient,
  table: string,
  match?: Record<string, string>,
): Promise<number> {
  let query = supabase.from(table).select("*", { count: "exact", head: true });
  if (match) query = query.match(match);
  const { count } = await query;
  return count ?? 0;
}

export default async function AdminDashboardPage() {
  const supabase = await createServerSupabase();
  if (!supabase) return null; // Layout already renders the setup notice.

  const [trades, published, newMessages, subscribers, activePredictions] =
    await Promise.all([
      getCount(supabase, "trades"),
      getCount(supabase, "trades", { status: "published" }),
      getCount(supabase, "contact_messages", { status: "new" }),
      getCount(supabase, "subscribers"),
      getCount(supabase, "predictions", { status: "active" }),
    ]);

  const stats = [
    {
      label: "Total trades",
      value: trades,
      sub: `${published} published`,
      Icon: LineChart,
      href: "/admin/trades",
    },
    {
      label: "Active predictions",
      value: activePredictions,
      sub: "Awaiting resolution",
      Icon: Target,
      href: "/admin/content",
    },
    {
      label: "New messages",
      value: newMessages,
      sub: "Unread in inbox",
      Icon: Inbox,
      href: "/admin/messages",
    },
    {
      label: "Subscribers",
      value: subscribers,
      sub: "Newsletter list",
      Icon: Mail,
      href: "/admin/subscribers",
    },
  ];

  return (
    <div>
      <header className="mb-8">
        <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Site activity at a glance.
        </p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map(({ label, value, sub, Icon, href }) => (
          <Link key={label} href={href} className="focus-ring group rounded-xl">
            <Card hover>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <Icon className="size-5 text-primary" aria-hidden />
                  <ArrowRight
                    className="size-4 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100"
                    aria-hidden
                  />
                </div>
                <p className="mt-4 font-mono text-3xl font-semibold tracking-tight">
                  {value}
                </p>
                <p className="mt-1 text-sm font-medium">{label}</p>
                <p className="text-xs text-muted-foreground">{sub}</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      <Card className="mt-8">
        <CardContent className="p-6">
          <h2 className="font-semibold">Quick actions</h2>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link
              href="/admin/trades/new"
              className="focus-ring rounded-lg border border-border bg-secondary px-4 py-2 text-sm transition-colors hover:bg-accent"
            >
              Log a trade
            </Link>
            <Link
              href="/admin/messages"
              className="focus-ring rounded-lg border border-border bg-secondary px-4 py-2 text-sm transition-colors hover:bg-accent"
            >
              Review messages
            </Link>
            <Link
              href="/"
              className="focus-ring rounded-lg border border-border bg-secondary px-4 py-2 text-sm transition-colors hover:bg-accent"
            >
              View live site
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
