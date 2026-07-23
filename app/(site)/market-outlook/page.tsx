import { PageHeader } from "@/components/shared/page-header";
import { Section } from "@/components/shared/section";
import { PredictionCard } from "@/components/shared/prediction-card";
import { Reveal } from "@/components/motion/reveal";
import { getPredictions } from "@/lib/queries/content";
import { createMetadata } from "@/lib/seo";

export const revalidate = 300;

export const metadata = createMetadata({
  title: "Market Outlook",
  description:
    "Weekly market outlooks with explicit targets and invalidation levels — every call tracked to its outcome, right or wrong.",
  path: "/market-outlook",
});

export default async function MarketOutlookPage() {
  const predictions = await getPredictions(20);
  const resolved = predictions.filter((p) => p.status !== "active");
  const hits = resolved.filter((p) => p.status === "hit").length;

  return (
    <>
      <PageHeader
        eyebrow="Market Outlook"
        title="Calls with consequences"
        description={`Every outlook ships with a target and an invalidation level, then gets marked when it resolves. ${resolved.length > 0 ? `${hits} of the last ${resolved.length} resolved calls hit their target — and the misses are all still here.` : "The misses stay published — that's the standard."}`}
      />
      <Section>
        <ul className="grid gap-5 md:grid-cols-2">
          {predictions.map((prediction, i) => (
            <Reveal as="li" key={prediction.id} delay={Math.min(i, 5) * 0.06}>
              <PredictionCard prediction={prediction} />
            </Reveal>
          ))}
        </ul>
      </Section>
    </>
  );
}
