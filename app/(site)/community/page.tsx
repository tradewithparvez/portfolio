import { MessageCircle, Send, Users, Youtube } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { PageHeader } from "@/components/shared/page-header";
import { Section } from "@/components/shared/section";
import { Reveal } from "@/components/motion/reveal";
import { NewsletterSection } from "@/components/home/newsletter-section";
import { siteConfig } from "@/lib/constants";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Community",
  description:
    "Join a trading community built on journals, accountability and honest process — not signals. Discord, Telegram and weekly live sessions.",
  path: "/community",
});

const channels = [
  {
    Icon: MessageCircle,
    name: "Discord",
    description:
      "The core of the community: journal-review channels, session recaps, accountability groups and a strict no-signals rule.",
    href: siteConfig.links.discord,
    cta: "Join the Discord",
  },
  {
    Icon: Youtube,
    name: "YouTube",
    description:
      "Weekly live London sessions, trade breakdowns and the Sunday outlook — everything stays up, including the losing weeks.",
    href: siteConfig.links.youtube,
    cta: "Subscribe on YouTube",
  },
  {
    Icon: Send,
    name: "Telegram",
    description:
      "Stream notifications and journal updates only. No trade alerts, no promotions — a quiet channel by design.",
    href: siteConfig.links.telegram,
    cta: "Follow on Telegram",
  },
];

export default function CommunityPage() {
  return (
    <>
      <PageHeader
        eyebrow="Community"
        title="Serious traders, zero signal-selling"
        description="12,000+ traders learning process together. The only rule that matters: we share journals and reasoning, never buy/sell calls."
      >
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Users className="size-4 text-primary" aria-hidden />
          Free to join — mentorship and premium tiers coming soon
        </div>
      </PageHeader>

      <Section>
        <ul className="grid gap-5 md:grid-cols-3">
          {channels.map((channel, i) => (
            <Reveal as="li" key={channel.name} delay={i * 0.08}>
              <Card hover className="flex h-full flex-col">
                <CardContent className="flex flex-1 flex-col p-6">
                  <channel.Icon className="size-7 text-primary" aria-hidden />
                  <h2 className="mt-4 text-lg font-semibold">{channel.name}</h2>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {channel.description}
                  </p>
                  <Button asChild variant="secondary" className="mt-6 w-full">
                    <a href={channel.href} target="_blank" rel="noopener noreferrer">
                      {channel.cta}
                    </a>
                  </Button>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </ul>
      </Section>

      <NewsletterSection />
    </>
  );
}
