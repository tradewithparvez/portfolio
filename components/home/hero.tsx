"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, PlayCircle, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

const ease = [0.21, 0.47, 0.32, 0.98] as const;

export function Hero() {
  const reduce = useReducedMotion();

  const fadeUp = (delay: number) => ({
    initial: { opacity: 0, y: reduce ? 0 : 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease },
  });

  return (
    <section className="relative overflow-hidden pt-16">
      {/* Layered backdrop: dot grid + emerald glow, masked toward the top. */}
      <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_35%,black,transparent)]" />
      <div className="glow-top absolute inset-0" />
      <div
        className="absolute left-1/2 top-24 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-primary/10 blur-[140px] motion-safe:animate-pulse-glow"
        aria-hidden
      />

      <div className="container relative flex min-h-[calc(100dvh-4rem)] flex-col items-center justify-center py-24 text-center">
        <motion.div {...fadeUp(0)}>
          <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium text-muted-foreground">
            <ShieldCheck className="size-3.5 text-primary" aria-hidden />
            Every trade documented since 2019 — wins and losses
          </span>
        </motion.div>

        <motion.h1
          {...fadeUp(0.1)}
          className="text-gradient mt-8 max-w-4xl text-balance text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"
        >
          Process over promises.
          <br />
          Proof over hype.
        </motion.h1>

        <motion.p
          {...fadeUp(0.2)}
          className="mt-6 max-w-2xl text-balance text-base leading-relaxed text-muted-foreground sm:text-lg"
        >
          I trade funded capital with a documented, rules-based process — and
          publish every result. No signals, no lifestyle marketing. Just the
          craft of trading, taught transparently.
        </motion.p>

        <motion.div
          {...fadeUp(0.3)}
          className="mt-10 flex flex-col items-center gap-4 sm:flex-row"
        >
          <Button asChild size="lg">
            <Link href="/journal">
              Explore the Trade Journal
              <ArrowRight className="size-4" aria-hidden />
            </Link>
          </Button>
          <Button asChild variant="secondary" size="lg">
            <Link href="/live">
              <PlayCircle className="size-4" aria-hidden />
              Watch Live Trading
            </Link>
          </Button>
        </motion.div>

        <motion.p
          {...fadeUp(0.45)}
          className="mt-16 text-xs uppercase tracking-[0.25em] text-muted-foreground/60"
        >
          Trusted by a community of 12,000+ traders
        </motion.p>
      </div>
    </section>
  );
}
