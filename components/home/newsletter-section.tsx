import { Mail } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { NewsletterForm } from "@/components/forms/newsletter-form";

export function NewsletterSection() {
  return (
    <section
      aria-label="Newsletter"
      className="relative overflow-hidden border-t border-border/60 bg-card/20"
    >
      <div className="glow-top absolute inset-0" aria-hidden />
      <div className="container relative py-20 text-center sm:py-28">
        <Reveal>
          <div className="mx-auto mb-6 flex size-12 items-center justify-center rounded-xl border border-border bg-secondary">
            <Mail className="size-5 text-primary" aria-hidden />
          </div>
          <h2 className="text-gradient mx-auto max-w-xl text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            The weekly debrief
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-balance text-muted-foreground">
            Every Sunday: the week's trades reviewed, the outlook for the week
            ahead, and one lesson worth keeping. Honest even when the week was
            red.
          </p>
          <div className="mt-8">
            <NewsletterForm />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
