import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Image from "next/image";
import { ArrowDownRight, ArrowLeft, ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Markdown } from "@/components/shared/markdown";
import { Reveal } from "@/components/motion/reveal";
import { getTradeBySlug, getTrades } from "@/lib/queries/content";
import { createMetadata } from "@/lib/seo";
import { formatDate, formatR } from "@/lib/utils";

export const revalidate = 300;

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const trades = await getTrades(100);
  return trades.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const trade = await getTradeBySlug(slug);
  if (!trade) return {};
  return createMetadata({
    title: `${trade.symbol} ${trade.direction} — ${trade.setup_name}`,
    description: `Full breakdown of a ${trade.symbol} ${trade.direction} trade: setup, execution, result (${trade.result_r != null ? formatR(trade.result_r) : "open"}) and the lesson.`,
    path: `/journal/${trade.slug}`,
    ogType: "article",
    publishedTime: trade.entered_at,
  });
}

const outcomeVariant = {
  win: "profit",
  loss: "loss",
  breakeven: "neutral",
  open: "outline",
} as const;

export default async function TradeBreakdownPage({ params }: Props) {
  const { slug } = await params;
  const trade = await getTradeBySlug(slug);
  if (!trade) notFound();

  const DirectionIcon = trade.direction === "long" ? ArrowUpRight : ArrowDownRight;

  const specs: [string, string][] = [
    ["Market", trade.market],
    ["Timeframe", trade.timeframe],
    ["Entry", String(trade.entry_price)],
    ["Stop loss", String(trade.stop_loss)],
    ["Take profit", trade.take_profit != null ? String(trade.take_profit) : "—"],
    ["Exit", trade.exit_price != null ? String(trade.exit_price) : "—"],
    ["Planned R:R", trade.risk_reward != null ? `1:${trade.risk_reward.toFixed(1)}` : "—"],
    ["Result", trade.result_r != null ? formatR(trade.result_r) : "Open"],
  ];

  return (
    <article className="container max-w-3xl py-16 sm:py-24">
      <Reveal>
        <Link
          href="/journal"
          className="focus-ring inline-flex items-center gap-1.5 rounded-md text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4" aria-hidden />
          Back to journal
        </Link>

        <header className="mt-8">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="flex items-center gap-2 font-mono text-3xl font-semibold tracking-tight sm:text-4xl">
              {trade.symbol}
              <DirectionIcon
                className={
                  trade.direction === "long"
                    ? "size-7 text-profit"
                    : "size-7 text-loss"
                }
                aria-hidden
              />
            </h1>
            <Badge variant={outcomeVariant[trade.outcome]} className="text-sm">
              {trade.outcome === "open"
                ? "Open"
                : trade.result_r != null
                  ? formatR(trade.result_r)
                  : trade.outcome}
            </Badge>
          </div>
          <p className="mt-2 text-lg text-muted-foreground">{trade.setup_name}</p>
          <p className="mt-1 text-sm text-muted-foreground/70">
            {formatDate(trade.entered_at)}
            {trade.exited_at && ` → ${formatDate(trade.exited_at)}`}
          </p>
        </header>

        {/* Chart screenshots uploaded via the admin panel. */}
        {trade.images && trade.images.length > 0 && (
          <div className="mt-10 space-y-6">
            {trade.images.map((img) => (
              <figure key={img.id} className="overflow-hidden rounded-xl border border-border">
                <Image
                  src={img.public_url}
                  alt={img.caption ?? `${trade.symbol} chart`}
                  width={1280}
                  height={720}
                  className="w-full"
                  loading="lazy"
                />
                {img.caption && (
                  <figcaption className="border-t border-border bg-card px-4 py-2.5 text-xs text-muted-foreground">
                    {img.caption}
                  </figcaption>
                )}
              </figure>
            ))}
          </div>
        )}

        <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-4">
          {specs.map(([label, value]) => (
            <div key={label} className="bg-card p-4">
              <dt className="text-xs text-muted-foreground">{label}</dt>
              <dd className="mt-1 font-mono text-sm font-medium capitalize">
                {value}
              </dd>
            </div>
          ))}
        </dl>

        {trade.analysis && (
          <div className="mt-12">
            <h2 className="text-xl font-semibold tracking-tight">The breakdown</h2>
            <div className="mt-5">
              <Markdown content={trade.analysis} />
            </div>
          </div>
        )}

        {trade.lessons && (
          <aside className="mt-10 rounded-xl border border-primary/20 bg-primary/5 p-6">
            <h2 className="text-sm font-semibold uppercase tracking-widest text-primary">
              The lesson
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-foreground/90">
              {trade.lessons}
            </p>
          </aside>
        )}
      </Reveal>
    </article>
  );
}
