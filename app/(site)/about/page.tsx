import Link from "next/link";
import { ArrowRight, BookOpenCheck, LineChart, ShieldCheck, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { PageHeader } from "@/components/shared/page-header";
import { Section } from "@/components/shared/section";
import { Reveal } from "@/components/motion/reveal";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "About",
  description:
    "Who I am, how I trade, and why everything on this site — wins and losses — is published in full.",
  path: "/about",
});

const values = [
  {
    Icon: ShieldCheck,
    title: "Radical transparency",
    body: "Every trade is published with its outcome — the losers stay up forever. If a track record can't survive scrutiny, it isn't a track record.",
  },
  {
    Icon: LineChart,
    title: "Process over outcome",
    body: "A good trade is one that followed the rules, regardless of P&L. The journal grades execution, not luck.",
  },
  {
    Icon: BookOpenCheck,
    title: "Education, not signals",
    body: "I will never sell you a buy/sell alert. I teach the reasoning so you can build your own edge — that's the only thing that lasts.",
  },
  {
    Icon: Users,
    title: "Community first",
    body: "Trading is lonely by default. The community exists so nobody has to learn discipline in isolation.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title="A trader, documented in public"
        description="I'm Md. Parvez Hossain — a full-time price action trader managing funded capital across multiple prop firms. Since 2019 I've journaled every trade I've taken, and since 2024 I've published all of it."
      />

      <Section
        eyebrow="The short version"
        title="From two blown accounts to funded capital"
      >
        <div className="grid gap-12 lg:grid-cols-2">
          <Reveal className="space-y-5 text-[15px] leading-relaxed text-muted-foreground">
            <p>
              I started the way most retail traders do: overleveraged,
              undereducated, and convinced I was one indicator away from
              consistency. Two blown accounts later, I stopped trading live for
              a full year and rebuilt from zero — one strategy, one market, one
              session, and a journal entry for every single decision.
            </p>
            <p>
              That journal became the foundation of everything here. It's how I
              passed my first funded evaluation, how I scaled to multiple
              six-figure funded accounts, and how I know — with data, not
              feelings — exactly where my edge comes from.
            </p>
            <p>
              Today I split my time between trading the London session and
              building this platform: a place where the process is shown as it
              actually is. Slow, repetitive, occasionally painful, and
              absolutely learnable.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="glass rounded-2xl p-8">
              <h3 className="font-semibold">What I trade</h3>
              <dl className="mt-6 space-y-4 text-sm">
                {[
                  ["Markets", "FX majors, Gold, US indices"],
                  ["Style", "Intraday price action, session-based"],
                  ["Timeframes", "H4 bias → H1/M15 execution"],
                  ["Risk per trade", "0.5–1.0% fixed fractional"],
                  ["Sessions", "London open, NY overlap"],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="flex items-center justify-between border-b border-border/60 pb-3 last:border-0"
                  >
                    <dt className="text-muted-foreground">{label}</dt>
                    <dd className="font-medium text-foreground">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section
        eyebrow="Principles"
        title="What this platform stands for"
        className="border-t border-border/60 bg-card/20"
      >
        <ul className="grid gap-5 sm:grid-cols-2">
          {values.map((v, i) => (
            <Reveal as="li" key={v.title} delay={i * 0.07}>
              <Card hover className="h-full">
                <CardContent className="p-6">
                  <v.Icon className="size-6 text-primary" aria-hidden />
                  <h3 className="mt-4 font-semibold">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {v.body}
                  </p>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </ul>
        <Reveal className="mt-12 text-center">
          <Button asChild size="lg">
            <Link href="/journey">
              Read the full journey
              <ArrowRight className="size-4" aria-hidden />
            </Link>
          </Button>
        </Reveal>
      </Section>
    </>
  );
}
