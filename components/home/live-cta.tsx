import Link from "next/link";
import { PlayCircle, Radio } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";

/** Full-width banner driving to the live trading page. */
export function LiveCta() {
  return (
    <section aria-label="Live trading" className="border-t border-border/60">
      <div className="container py-20 sm:py-28">
        <Reveal>
          <div className="glass relative overflow-hidden rounded-2xl p-10 text-center sm:p-16">
            <div
              className="absolute left-1/2 top-0 h-64 w-[500px] -translate-x-1/2 rounded-full bg-primary/15 blur-[100px]"
              aria-hidden
            />
            <div className="relative">
              <span className="inline-flex items-center gap-2 rounded-full border border-loss/25 bg-loss/10 px-4 py-1.5 text-xs font-medium text-loss">
                <Radio className="size-3.5 motion-safe:animate-pulse" aria-hidden />
                Live sessions every week
              </span>
              <h2 className="text-gradient mx-auto mt-6 max-w-2xl text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
                Watch the process live — decisions, doubts and all
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-balance text-muted-foreground">
                London session live streams with full commentary. Some days end
                with no trade at all — and those are often the most valuable
                sessions to watch.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Button asChild size="lg">
                  <Link href="/live">
                    <PlayCircle className="size-4" aria-hidden />
                    Join the next session
                  </Link>
                </Button>
                <Button asChild variant="ghost" size="lg">
                  <Link href="/community">Get stream notifications</Link>
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
