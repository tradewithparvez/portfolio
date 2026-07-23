import { Reveal } from "@/components/motion/reveal";
import { Counter } from "@/components/motion/counter";
import type { TradingStats } from "@/lib/types";

/**
 * The numbers that build trust — sourced from the live journal via the
 * `trading_stats` DB view, never hand-typed. Deliberately includes win rate
 * (not just profits): honesty is the differentiator.
 */
export function TrustMetrics({ stats }: { stats: TradingStats }) {
  const metrics = [
    {
      label: "Documented trades",
      value: stats.totalTrades,
      suffix: "+",
      note: "Every one published — including losses",
    },
    {
      label: "Win rate",
      value: stats.winRate,
      suffix: "%",
      decimals: 1,
      note: "Across the full public journal",
    },
    {
      label: "Funded capital",
      value: stats.fundedCapital / 1000,
      prefix: "$",
      suffix: "K",
      note: "Across verified prop firm accounts",
    },
    {
      label: "Years trading",
      value: stats.yearsActive,
      note: "Full-time since 2021",
    },
  ];

  return (
    <section
      aria-label="Trading track record"
      className="border-y border-border/60 bg-card/30"
    >
      <div className="container grid grid-cols-2 divide-border/60 lg:grid-cols-4 lg:divide-x">
        {metrics.map((m, i) => (
          <Reveal key={m.label} delay={i * 0.08} className="px-6 py-10 lg:py-14">
            <p className="font-mono text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              <Counter
                value={m.value}
                prefix={m.prefix}
                suffix={m.suffix}
                decimals={m.decimals ?? 0}
              />
            </p>
            <p className="mt-2 text-sm font-medium text-foreground/90">
              {m.label}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
              {m.note}
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
