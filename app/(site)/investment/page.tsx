import { AlertTriangle, BookOpen, PiggyBank, Scale } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { PageHeader } from "@/components/shared/page-header";
import { Section } from "@/components/shared/section";
import { Reveal } from "@/components/motion/reveal";
import { RISK_DISCLAIMER } from "@/lib/constants";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Investment",
  description:
    "How I think about capital outside of trading: education-first principles on saving, allocation and long-term compounding. Not financial advice.",
  path: "/investment",
});

const topics = [
  {
    Icon: PiggyBank,
    title: "Trading income is lumpy — plan like it",
    body: "Payouts are irregular by nature. I run a 12-month expense floor in cash before a single dollar is allocated anywhere else. Boring, and the reason red quarters don't become emergencies.",
  },
  {
    Icon: Scale,
    title: "The barbell: trading capital vs. everything else",
    body: "Active trading capital is the small, high-risk end. The other end is deliberately dull long-horizon holdings I don't touch. The two never mix — funded accounts help enforce that separation.",
  },
  {
    Icon: BookOpen,
    title: "Skill is the best-performing asset",
    body: "The highest-return investment I've made was a year of unpaid screen time and journaling. Education compounds ahead of any market position — spend there first.",
  },
];

export default function InvestmentPage() {
  return (
    <>
      <PageHeader
        eyebrow="Investment"
        title="Thinking in decades, trading in sessions"
        description="How I organize capital around a trading career. Principles and frameworks only — nothing here is a recommendation to buy or sell anything."
      />
      <Section>
        <ul className="mx-auto grid max-w-4xl gap-5">
          {topics.map((t, i) => (
            <Reveal as="li" key={t.title} delay={i * 0.07}>
              <Card hover>
                <CardContent className="flex flex-col gap-5 p-8 sm:flex-row">
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-border bg-secondary">
                    <t.Icon className="size-5 text-primary" aria-hidden />
                  </div>
                  <div>
                    <h2 className="text-lg font-semibold tracking-tight">
                      {t.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {t.body}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </ul>

        <Reveal className="mx-auto mt-12 max-w-4xl">
          <div className="flex items-start gap-4 rounded-xl border border-gold/25 bg-gold/5 p-6">
            <AlertTriangle className="mt-0.5 size-5 shrink-0 text-gold" aria-hidden />
            <p className="text-sm leading-relaxed text-muted-foreground">
              {RISK_DISCLAIMER} I am not a licensed financial advisor, and this
              page describes my personal approach only.
            </p>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
