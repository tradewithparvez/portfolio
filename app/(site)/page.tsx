import { Hero } from "@/components/home/hero";
import { TrustMetrics } from "@/components/home/trust-metrics";
import { FundedAccountsSection } from "@/components/home/funded-accounts-section";
import { TimelineSection } from "@/components/home/timeline-section";
import { FeaturedTrades } from "@/components/home/featured-trades";
import { LatestPredictions } from "@/components/home/latest-predictions";
import { LiveCta } from "@/components/home/live-cta";
import { Testimonials } from "@/components/home/testimonials";
import { NewsletterSection } from "@/components/home/newsletter-section";
import { TradingViewTicker } from "@/components/shared/tradingview-ticker";
import {
  getFeaturedTrades,
  getFundedAccounts,
  getMilestones,
  getPredictions,
  getTestimonials,
  getTradingStats,
} from "@/lib/queries/content";

// ISR: regenerate at most every 5 minutes — fresh content, static speed.
export const revalidate = 300;

export default async function HomePage() {
  // All sections fetch in parallel; the page streams as one static unit.
  const [stats, accounts, milestones, trades, predictions, testimonials] =
    await Promise.all([
      getTradingStats(),
      getFundedAccounts(),
      getMilestones(),
      getFeaturedTrades(3),
      getPredictions(3),
      getTestimonials(),
    ]);

  return (
    <>
      <Hero />
      <TradingViewTicker />
      <TrustMetrics stats={stats} />
      <FundedAccountsSection accounts={accounts} />
      <TimelineSection milestones={milestones} />
      <FeaturedTrades trades={trades} />
      <LatestPredictions predictions={predictions} />
      <LiveCta />
      <Testimonials testimonials={testimonials} />
      <NewsletterSection />
    </>
  );
}
