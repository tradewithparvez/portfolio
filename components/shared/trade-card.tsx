import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, CalendarDays } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { formatDate, formatR } from "@/lib/utils";
import type { Trade } from "@/lib/types";

const outcomeVariant = {
  win: "profit",
  loss: "loss",
  breakeven: "neutral",
  open: "outline",
} as const;

const outcomeLabel = {
  win: "Win",
  loss: "Loss",
  breakeven: "Breakeven",
  open: "Open",
} as const;

/** Journal entry card — links through to the full trade breakdown. */
export function TradeCard({ trade }: { trade: Trade }) {
  const DirectionIcon = trade.direction === "long" ? ArrowUpRight : ArrowDownRight;

  return (
    <Link
      href={`/journal/${trade.slug}`}
      className="focus-ring group block rounded-xl"
      aria-label={`${trade.symbol} ${trade.direction} — ${trade.setup_name}`}
    >
      <Card hover className="h-full">
        <CardHeader className="flex-row items-start justify-between space-y-0">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-lg font-semibold tracking-tight">
                {trade.symbol}
              </span>
              <DirectionIcon
                className={
                  trade.direction === "long"
                    ? "size-4 text-profit"
                    : "size-4 text-loss"
                }
                aria-hidden
              />
              <span className="text-xs uppercase tracking-wider text-muted-foreground">
                {trade.direction}
              </span>
            </div>
            <p className="mt-1 text-sm text-muted-foreground">
              {trade.setup_name}
            </p>
          </div>
          <Badge variant={outcomeVariant[trade.outcome]}>
            {outcomeLabel[trade.outcome]}
          </Badge>
        </CardHeader>
        <CardContent>
          <dl className="grid grid-cols-3 gap-4 border-t border-border/60 pt-4 text-sm">
            <div>
              <dt className="text-xs text-muted-foreground">Result</dt>
              <dd
                className={`mt-0.5 font-mono font-semibold ${
                  (trade.result_r ?? 0) > 0
                    ? "text-profit"
                    : (trade.result_r ?? 0) < 0
                      ? "text-loss"
                      : "text-foreground"
                }`}
              >
                {trade.result_r != null ? formatR(trade.result_r) : "—"}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">R:R</dt>
              <dd className="mt-0.5 font-mono font-medium">
                {trade.risk_reward != null ? `1:${trade.risk_reward.toFixed(1)}` : "—"}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">Timeframe</dt>
              <dd className="mt-0.5 font-mono font-medium">{trade.timeframe}</dd>
            </div>
          </dl>
          <p className="mt-4 flex items-center gap-1.5 text-xs text-muted-foreground">
            <CalendarDays className="size-3.5" aria-hidden />
            {formatDate(trade.entered_at)}
            <span className="ml-auto text-primary opacity-0 transition-opacity duration-200 group-hover:opacity-100">
              Read breakdown →
            </span>
          </p>
        </CardContent>
      </Card>
    </Link>
  );
}
