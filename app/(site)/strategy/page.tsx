import { Crosshair, GitBranch, Scale, Timer } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { PageHeader } from "@/components/shared/page-header";
import { Section } from "@/components/shared/section";
import { Reveal } from "@/components/motion/reveal";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Trading Strategy",
  description:
    "The complete rules-based framework: bias, setups, risk management and trade management — published in full.",
  path: "/strategy",
});

const pillars = [
  {
    Icon: GitBranch,
    title: "1 · Higher-timeframe bias",
    body: "Weekly and daily structure decide direction before any trade is considered. Where is price drawn to — the liquidity above, or below? No bias, no trade.",
  },
  {
    Icon: Crosshair,
    title: "2 · Session-based setups",
    body: "Two setups only: the London breakout-retest and the post-sweep reclaim. Both require a liquidity event first — a raid of an obvious level — then confirmation.",
  },
  {
    Icon: Scale,
    title: "3 · Fixed-fractional risk",
    body: "0.75% base risk per trade, cut to 0.5% after two losses, never above 1%. Two losses in a day ends the session. The math of survival is non-negotiable.",
  },
  {
    Icon: Timer,
    title: "4 · Mechanical management",
    body: "Stop to breakeven at +1R. Scale half at +2R, runner to the target level. Rules written before entry — never improvised mid-trade.",
  },
];

const rules = [
  "No trades during tier-1 news releases — ever.",
  "No trade after 11:00 London unless a NY setup forms at a marked level.",
  "Maximum two positions open, never correlated.",
  "Every trade journaled the same day — screenshot, reasoning, grade.",
  "Red week? Size halves the following week until a green week resets it.",
  "The daily loss limit is two trades. The weekly limit is -4R. Hit either, walk away.",
];

export default function StrategyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Trading Strategy"
        title="The entire edge, on one page"
        description="No secret sauce, no locked course. The framework is simple to read and hard to execute — the edge is in the discipline, not the diagram."
      />

      <Section eyebrow="Framework" title="Four pillars, in order">
        <ul className="grid gap-5 sm:grid-cols-2">
          {pillars.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 0.07}>
              <Card hover className="h-full">
                <CardContent className="p-6">
                  <p.Icon className="size-6 text-primary" aria-hidden />
                  <h3 className="mt-4 font-semibold">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {p.body}
                  </p>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section
        eyebrow="Non-negotiables"
        title="The rules that protect the edge"
        description="Strategy tells you when to act. These rules stop you from acting when you shouldn't — they matter more."
        className="border-t border-border/60 bg-card/20"
      >
        <ol className="mx-auto max-w-2xl space-y-4">
          {rules.map((rule, i) => (
            <Reveal as="li" key={rule} delay={i * 0.05}>
              <div className="flex items-start gap-4 rounded-xl border border-border bg-card p-5">
                <span
                  className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary/10 font-mono text-sm font-semibold text-primary"
                  aria-hidden
                >
                  {i + 1}
                </span>
                <p className="text-sm leading-relaxed text-foreground/90">{rule}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </Section>
    </>
  );
}
