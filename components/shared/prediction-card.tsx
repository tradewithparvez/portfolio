import { ArrowDownRight, ArrowUpRight, Target, XCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { formatDate } from "@/lib/utils";
import type { Prediction } from "@/lib/types";

const statusMeta = {
  active: { label: "Active", variant: "outline" as const },
  hit: { label: "Target Hit", variant: "profit" as const },
  invalidated: { label: "Invalidated", variant: "loss" as const },
  expired: { label: "Expired", variant: "neutral" as const },
};

/**
 * Market call card. Invalidated calls render exactly like winners —
 * tracked accountability is the entire point of the outlook page.
 */
export function PredictionCard({ prediction }: { prediction: Prediction }) {
  const meta = statusMeta[prediction.status];
  const DirectionIcon =
    prediction.direction === "long" ? ArrowUpRight : ArrowDownRight;

  return (
    <Card hover className="h-full">
      <CardHeader className="flex-row items-start justify-between space-y-0">
        <div className="flex items-center gap-2">
          <span className="font-mono text-lg font-semibold">
            {prediction.symbol}
          </span>
          <DirectionIcon
            className={
              prediction.direction === "long"
                ? "size-4 text-profit"
                : "size-4 text-loss"
            }
            aria-hidden
          />
        </div>
        <Badge variant={meta.variant}>{meta.label}</Badge>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm leading-relaxed text-muted-foreground">
          {prediction.thesis}
        </p>
        <div className="grid gap-2 border-t border-border/60 pt-4 text-xs">
          {prediction.target_level && (
            <p className="flex items-center gap-2 text-muted-foreground">
              <Target className="size-3.5 text-primary" aria-hidden />
              Target: <span className="font-mono text-foreground">{prediction.target_level}</span>
            </p>
          )}
          {prediction.invalidation_level && (
            <p className="flex items-center gap-2 text-muted-foreground">
              <XCircle className="size-3.5 text-loss/80" aria-hidden />
              Invalidation: <span className="font-mono text-foreground">{prediction.invalidation_level}</span>
            </p>
          )}
        </div>
        {prediction.outcome_notes && (
          <p className="rounded-lg bg-muted/60 p-3 text-xs leading-relaxed text-muted-foreground">
            {prediction.outcome_notes}
          </p>
        )}
        <p className="text-xs text-muted-foreground/70">
          Published {formatDate(prediction.published_at)}
        </p>
      </CardContent>
    </Card>
  );
}
