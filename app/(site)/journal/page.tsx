import { PageHeader } from "@/components/shared/page-header";
import { Section } from "@/components/shared/section";
import { TradeCard } from "@/components/shared/trade-card";
import { Reveal } from "@/components/motion/reveal";
import { getTrades, getTradingStats } from "@/lib/queries/content";
import { createMetadata } from "@/lib/seo";
import { formatR } from "@/lib/utils";

export const revalidate = 300;

export const metadata = createMetadata({
  title: "Trade Journal",
  description:
    "The public trade journal — every documented trade with entry, exit, reasoning and result. Wins, losses and breakevens.",
  path: "/journal",
});

export default async function JournalPage() {
  const [trades, stats] = await Promise.all([getTrades(50), getTradingStats()]);

  return (
    <>
      <PageHeader
        eyebrow="Trade Journal"
        title="Every trade, published"
        description={`${stats.totalTrades}+ documented trades at a ${stats.winRate.toFixed(1)}% win rate and ${formatR(stats.avgR)} average result. The losses are here too — they're the point.`}
      />
      <Section>
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {trades.map((trade, i) => (
            <Reveal as="li" key={trade.id} delay={Math.min(i, 5) * 0.06}>
              <TradeCard trade={trade} />
            </Reveal>
          ))}
        </ul>
      </Section>
    </>
  );
}
