import { Quote } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Reveal } from "@/components/motion/reveal";
import { Section } from "@/components/shared/section";
import type { Testimonial } from "@/lib/types";

export function Testimonials({ testimonials }: { testimonials: Testimonial[] }) {
  return (
    <Section
      id="testimonials"
      eyebrow="Community Voices"
      title="What traders say about learning here"
      centered
      className="border-t border-border/60"
    >
      <ul className="columns-1 gap-5 sm:columns-2 lg:columns-2 xl:columns-2 [&>li]:mb-5 sm:[&>li]:break-inside-avoid lg:mx-auto lg:max-w-4xl">
        {testimonials.map((t, i) => (
          <Reveal as="li" key={t.id} delay={i * 0.06}>
            <Card hover>
              <CardContent className="p-6">
                <Quote className="size-5 text-primary/60" aria-hidden />
                <blockquote className="mt-4 text-[15px] leading-relaxed text-foreground/90">
                  “{t.quote}”
                </blockquote>
                <footer className="mt-5 flex items-center gap-3 border-t border-border/60 pt-4">
                  <div
                    className="flex size-9 items-center justify-center rounded-full bg-gradient-to-br from-primary/30 to-primary/5 font-mono text-xs font-semibold text-primary"
                    aria-hidden
                  >
                    {t.author_name.charAt(0)}
                  </div>
                  <div>
                    <cite className="block text-sm font-medium not-italic text-foreground">
                      {t.author_name}
                    </cite>
                    {t.author_role && (
                      <span className="text-xs text-muted-foreground">
                        {t.author_role}
                      </span>
                    )}
                  </div>
                </footer>
              </CardContent>
            </Card>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
