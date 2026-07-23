import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";
import { Section } from "@/components/shared/section";
import { TradeCard } from "@/components/shared/trade-card";
import type { Trade } from "@/lib/types";

export function FeaturedTrades({ trades }: { trades: Trade[] }) {
  return (
    <Section
      id="featured-trades"
      eyebrow="Trade Journal"
      title="Recent trades, fully broken down"
      description="Entry, exit, reasoning and the lesson — for winners and losers alike. A losing trade executed correctly is a good trade."
      className="border-t border-border/60"
    >
      <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {trades.map((trade, i) => (
          <Reveal as="li" key={trade.id} delay={i * 0.08}>
            <TradeCard trade={trade} />
          </Reveal>
        ))}
      </ul>
      <Reveal className="mt-10 text-center">
        <Button asChild variant="outline">
          <Link href="/journal">
            Browse the full journal
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </Button>
      </Reveal>
    </Section>
  );
}
