import { Reveal } from "@/components/motion/reveal";
import { Section } from "@/components/shared/section";
import type { Milestone } from "@/lib/types";

/** Vertical journey timeline — honest about the losses at the start. */
export function TimelineSection({ milestones }: { milestones: Milestone[] }) {
  return (
    <Section
      id="timeline"
      eyebrow="The Journey"
      title="Six years, documented from the first blown account"
      description="No overnight success story. This is what the road actually looked like — including the parts most traders never show."
      className="relative overflow-hidden"
    >
      <div className="glow-top absolute inset-0 -z-10" />
      <ol className="relative mx-auto max-w-2xl">
        {/* Spine */}
        <div
          className="absolute bottom-4 left-[7px] top-2 w-px bg-gradient-to-b from-primary/60 via-border to-transparent"
          aria-hidden
        />
        {milestones.map((m, i) => (
          <Reveal as="li" key={m.id} delay={i * 0.06} className="relative pb-12 pl-10 last:pb-0">
            <span
              className="absolute left-0 top-1.5 size-[15px] rounded-full border-2 border-primary bg-background shadow-[0_0_12px_hsl(var(--primary)/0.5)]"
              aria-hidden
            />
            <p className="font-mono text-sm font-medium text-primary">{m.year}</p>
            <h3 className="mt-1 text-lg font-semibold tracking-tight">
              {m.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {m.description}
            </p>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
