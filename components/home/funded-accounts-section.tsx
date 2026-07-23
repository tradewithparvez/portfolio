import Link from "next/link";
import { ArrowRight, Award, BadgeCheck, TrendingUp } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Reveal } from "@/components/motion/reveal";
import { Section } from "@/components/shared/section";
import { formatUsd } from "@/lib/utils";
import type { FundedAccount } from "@/lib/types";

const statusMeta: Record<
  FundedAccount["status"],
  { label: string; variant: "profit" | "gold" | "outline" | "loss" }
> = {
  funded: { label: "Funded — Live", variant: "profit" },
  payout: { label: "Payouts Received", variant: "gold" },
  evaluation: { label: "In Evaluation", variant: "outline" },
  breached: { label: "Breached", variant: "loss" },
};

export function FundedAccountsSection({
  accounts,
}: {
  accounts: FundedAccount[];
}) {
  return (
    <Section
      id="funded-accounts"
      eyebrow="Funded Accounts"
      title="Trading real capital, under real rules"
      description="Prop firm accounts with strict drawdown limits — the harshest audit a process can face. Current status of every account, updated as it changes."
    >
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {accounts.map((account, i) => {
          const meta = statusMeta[account.status];
          return (
            <Reveal as="li" key={account.id} delay={i * 0.08}>
              <Card hover className="h-full">
                <CardHeader className="flex-row items-start justify-between space-y-0">
                  <div className="flex size-10 items-center justify-center rounded-lg border border-border bg-secondary">
                    <Award className="size-5 text-gold" aria-hidden />
                  </div>
                  <Badge variant={meta.variant}>{meta.label}</Badge>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    {account.firm_name}
                  </p>
                  <p className="mt-1 font-mono text-2xl font-semibold tracking-tight">
                    {formatUsd(account.account_size)}
                  </p>
                  <dl className="mt-4 space-y-2 border-t border-border/60 pt-4 text-xs text-muted-foreground">
                    <div className="flex items-center justify-between">
                      <dt className="flex items-center gap-1.5">
                        <BadgeCheck className="size-3.5" aria-hidden />
                        Phase
                      </dt>
                      <dd className="text-foreground/90">{account.phase ?? "—"}</dd>
                    </div>
                    <div className="flex items-center justify-between">
                      <dt className="flex items-center gap-1.5">
                        <TrendingUp className="size-3.5" aria-hidden />
                        Total payouts
                      </dt>
                      <dd className="font-mono text-foreground/90">
                        {account.total_payouts > 0
                          ? formatUsd(account.total_payouts)
                          : "—"}
                      </dd>
                    </div>
                  </dl>
                </CardContent>
              </Card>
            </Reveal>
          );
        })}
      </ul>
      <Reveal className="mt-10 text-center">
        <Button asChild variant="outline">
          <Link href="/funded-accounts">
            View all accounts &amp; certificates
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </Button>
      </Reveal>
    </Section>
  );
}
