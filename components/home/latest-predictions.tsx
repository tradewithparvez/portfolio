import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";
import { Section } from "@/components/shared/section";
import { PredictionCard } from "@/components/shared/prediction-card";
import type { Prediction } from "@/lib/types";

export function LatestPredictions({
  predictions,
}: {
  predictions: Prediction[];
}) {
  return (
    <Section
      id="predictions"
      eyebrow="Market Outlook"
      title="Every call tracked to its outcome"
      description="Weekly outlooks with explicit targets and invalidation levels. When a call is wrong, it stays published and gets marked — that's the standard."
      className="border-t border-border/60 bg-card/20"
    >
      <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {predictions.slice(0, 3).map((prediction, i) => (
          <Reveal as="li" key={prediction.id} delay={i * 0.08}>
            <PredictionCard prediction={prediction} />
          </Reveal>
        ))}
      </ul>
      <Reveal className="mt-10 text-center">
        <Button asChild variant="outline">
          <Link href="/market-outlook">
            See the full outlook history
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </Button>
      </Reveal>
    </Section>
  );
}
