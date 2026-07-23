import { Card, CardContent } from "@/components/ui/card";
import { PageHeader } from "@/components/shared/page-header";
import { Section } from "@/components/shared/section";
import { Reveal } from "@/components/motion/reveal";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Motivation",
  description:
    "The mindset that survives trading: principles on discipline, patience and process — earned the expensive way.",
  path: "/motivation",
});

const principles = [
  {
    title: "Discipline is a position",
    body: "You are always in a trade: either in the market, or in the discipline of staying out. Most of my edge has come from the second position.",
  },
  {
    title: "The market pays for patience, not activity",
    body: "Nobody is compensated per click. The traders who last are the ones who learned to be bored well.",
  },
  {
    title: "Losses are tuition, but only if you take the class",
    body: "A loss without a journal entry is just money gone. A loss with one is data. The difference compounds for years.",
  },
  {
    title: "Consistency before size",
    body: "A small account traded well becomes a large account. A large account traded poorly becomes a story you tell reluctantly.",
  },
  {
    title: "Your worst trade is your real system",
    body: "Anyone can follow rules on a good day. What you do after two losses, on no sleep, near a resistance level — that's your actual strategy.",
  },
  {
    title: "Slow is smooth, smooth is fast",
    body: "Six years to overnight consistency. Every shortcut I tried added a year; every fundamental I respected removed one.",
  },
];

export default function MotivationPage() {
  return (
    <>
      <PageHeader
        eyebrow="Motivation"
        title="The mindset is the strategy"
        description="No manifestation, no hustle-porn. These are the principles that kept me in the game long enough for skill to matter — written for the days when the chart wins."
      />
      <Section>
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {principles.map((p, i) => (
            <Reveal as="li" key={p.title} delay={Math.min(i, 5) * 0.06}>
              <Card hover className="h-full">
                <CardContent className="p-6">
                  <span
                    className="font-mono text-sm font-semibold text-primary/70"
                    aria-hidden
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h2 className="mt-3 text-lg font-semibold tracking-tight">
                    {p.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {p.body}
                  </p>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </ul>
      </Section>
    </>
  );
}
