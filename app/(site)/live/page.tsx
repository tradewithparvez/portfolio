import { CalendarClock, Youtube } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { PageHeader } from "@/components/shared/page-header";
import { Section } from "@/components/shared/section";
import { Reveal } from "@/components/motion/reveal";
import { getUpcomingSessions } from "@/lib/queries/content";
import { siteConfig } from "@/lib/constants";
import { createMetadata } from "@/lib/seo";

export const revalidate = 300;

export const metadata = createMetadata({
  title: "Live Trading",
  description:
    "Weekly live trading sessions on YouTube — London open with full commentary on every decision, including the no-trade days.",
  path: "/live",
});

export default async function LivePage() {
  const sessions = await getUpcomingSessions();
  const channelId = process.env.NEXT_PUBLIC_YOUTUBE_CHANNEL_ID;

  return (
    <>
      <PageHeader
        eyebrow="Live Trading"
        title="The process, unedited"
        description="Live London sessions with the full decision process narrated in real time. Some streams end without a single trade — watching restraint is the education."
      />

      <Section>
        <Reveal>
          <div className="overflow-hidden rounded-2xl border border-border bg-card">
            {channelId ? (
              <div className="aspect-video">
                <iframe
                  src={`https://www.youtube.com/embed/live_stream?channel=${channelId}`}
                  title="Live trading stream"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  loading="lazy"
                  className="size-full"
                />
              </div>
            ) : (
              <div className="flex aspect-video flex-col items-center justify-center gap-4 text-center">
                <Youtube className="size-10 text-loss" aria-hidden />
                <div>
                  <p className="font-medium">Stream embed appears here when live</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Set NEXT_PUBLIC_YOUTUBE_CHANNEL_ID to enable the live player.
                  </p>
                </div>
                <Button asChild variant="secondary">
                  <a
                    href={siteConfig.links.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Youtube className="size-4" aria-hidden />
                    Open the YouTube channel
                  </a>
                </Button>
              </div>
            )}
          </div>
        </Reveal>
      </Section>

      <Section
        eyebrow="Schedule"
        title="Upcoming sessions"
        className="border-t border-border/60 bg-card/20"
      >
        <ul className="mx-auto grid max-w-3xl gap-4">
          {sessions.map((session, i) => (
            <Reveal as="li" key={session.id} delay={i * 0.07}>
              <Card hover>
                <CardContent className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center">
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-border bg-secondary">
                    <CalendarClock className="size-5 text-primary" aria-hidden />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold">{session.title}</h3>
                    {session.description && (
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                        {session.description}
                      </p>
                    )}
                  </div>
                  <div className="text-left sm:text-right">
                    <p className="font-mono text-sm font-medium text-primary">
                      {new Intl.DateTimeFormat("en-US", {
                        weekday: "short",
                        month: "short",
                        day: "numeric",
                      }).format(new Date(session.scheduled_at))}
                    </p>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {new Intl.DateTimeFormat("en-US", {
                        hour: "numeric",
                        minute: "2-digit",
                      }).format(new Date(session.scheduled_at))}
                      {session.duration_minutes && ` · ${session.duration_minutes} min`}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </ul>
      </Section>
    </>
  );
}
