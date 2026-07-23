import Link from "next/link";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TradesTable } from "@/components/admin/trades-table";
import { createServerSupabase } from "@/lib/supabase/server";
import type { Trade } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function AdminTradesPage() {
  const supabase = await createServerSupabase();
  if (!supabase) return null;

  const { data } = await supabase
    .from("trades")
    .select("*")
    .order("entered_at", { ascending: false })
    .limit(100);

  const trades = (data ?? []) as Trade[];

  return (
    <div>
      <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Trades</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {trades.length} trades in the journal.
          </p>
        </div>
        <Button asChild>
          <Link href="/admin/trades/new">
            <Plus className="size-4" aria-hidden />
            Log trade
          </Link>
        </Button>
      </header>

      <TradesTable trades={trades} />
    </div>
  );
}
