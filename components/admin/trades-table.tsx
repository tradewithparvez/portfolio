"use client";

import { useOptimistic, useTransition } from "react";
import { Loader2, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { deleteTrade } from "@/lib/actions/trades";
import { formatDate, formatR } from "@/lib/utils";
import type { Trade } from "@/lib/types";

const outcomeVariant = {
  win: "profit",
  loss: "loss",
  breakeven: "neutral",
  open: "outline",
} as const;

/**
 * Optimistic delete: the row disappears immediately; if the server action
 * fails, React reverts the optimistic state automatically on re-render.
 */
export function TradesTable({ trades }: { trades: Trade[] }) {
  const [isPending, startTransition] = useTransition();
  const [optimisticTrades, removeOptimistic] = useOptimistic(
    trades,
    (current, deletedId: string) => current.filter((t) => t.id !== deletedId),
  );

  function handleDelete(trade: Trade) {
    if (!window.confirm(`Delete ${trade.symbol} — ${trade.setup_name}?`)) return;
    startTransition(async () => {
      removeOptimistic(trade.id);
      await deleteTrade(trade.id);
    });
  }

  if (optimisticTrades.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-border p-12 text-center text-sm text-muted-foreground">
        No trades yet — log the first one.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-border">
      <table className="w-full min-w-[720px] text-sm">
        <thead>
          <tr className="border-b border-border bg-card text-left text-xs uppercase tracking-wider text-muted-foreground">
            <th scope="col" className="px-4 py-3 font-medium">Symbol</th>
            <th scope="col" className="px-4 py-3 font-medium">Setup</th>
            <th scope="col" className="px-4 py-3 font-medium">Outcome</th>
            <th scope="col" className="px-4 py-3 font-medium">Result</th>
            <th scope="col" className="px-4 py-3 font-medium">Status</th>
            <th scope="col" className="px-4 py-3 font-medium">Date</th>
            <th scope="col" className="px-4 py-3 text-right font-medium">
              <span className="sr-only">Actions</span>
              {isPending && (
                <Loader2 className="ml-auto size-3.5 animate-spin" aria-label="Saving" />
              )}
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {optimisticTrades.map((trade) => (
            <tr key={trade.id} className="transition-colors hover:bg-accent/50">
              <td className="px-4 py-3 font-mono font-medium">{trade.symbol}</td>
              <td className="px-4 py-3 text-muted-foreground">
                {trade.setup_name}
              </td>
              <td className="px-4 py-3">
                <Badge variant={outcomeVariant[trade.outcome]}>
                  {trade.outcome}
                </Badge>
              </td>
              <td className="px-4 py-3 font-mono">
                {trade.result_r != null ? formatR(trade.result_r) : "—"}
              </td>
              <td className="px-4 py-3">
                <Badge variant={trade.status === "published" ? "profit" : "neutral"}>
                  {trade.status}
                </Badge>
              </td>
              <td className="px-4 py-3 text-muted-foreground">
                {formatDate(trade.entered_at)}
              </td>
              <td className="px-4 py-3 text-right">
                <button
                  type="button"
                  onClick={() => handleDelete(trade)}
                  className="focus-ring rounded-md p-2 text-muted-foreground transition-colors hover:bg-loss/10 hover:text-loss"
                  aria-label={`Delete ${trade.symbol} trade`}
                >
                  <Trash2 className="size-4" aria-hidden />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
