import { Award, BadgeCheck, TrendingUp } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { PageHeader } from "@/components/shared/page-header";
import { Section } from "@/components/shared/section";
import { Reveal } from "@/components/motion/reveal";
import { getFundedAccounts } from "@/lib/queries/content";
import { createMetadata } from "@/lib/seo";
import { formatDate, formatUsd } from "@/lib/utils";
import type { FundedAccount } from "@/lib/types";

export const revalidate = 300;

export const metadata = createMetadata({
  title: "Funded Accounts",
  description:
    "Every prop firm account — size, phase, payouts and status. Including evaluations still in progress.",
  path: "/funded-accounts",
});

const statusMeta: Record<
  FundedAccount["status"],
  { label: string; variant: "profit" | "gold" | "outline" | "loss" }
> = {
  funded: { label: "Funded — Live", variant: "profit" },
  payout: { label: "Payouts Received", variant: "gold" },
  evaluation: { label: "In Evaluation", variant: "outline" },
  breached: { label: "Breached", variant: "loss" },
};

export default async function FundedAccountsPage() {
  const accounts = await getFundedAccounts();
  const totalCapital = accounts
    .filter((a) => a.status === "funded" || a.status === "payout")
    .reduce((sum, a) => sum + a.account_size, 0);
  const totalPayouts = accounts.reduce((sum, a) => sum + a.total_payouts, 0);

  return (
    <>
      <PageHeader
        eyebrow="Funded Accounts"
        title="Real capital, external rules, public status"
        description={`Currently managing ${formatUsd(totalCapital)} in funded capital with ${formatUsd(totalPayouts)} in total payouts received. Evaluations in progress are listed too — pass or fail.`}
      />

      <Section>
        <ul className="grid gap-5 sm:grid-cols-2">
          {accounts.map((account, i) => {
            const meta = statusMeta[account.status];
            return (
              <Reveal as="li" key={account.id} delay={i * 0.07}>
                <Card hover className="h-full">
                  <CardHeader className="flex-row items-center justify-between space-y-0">
                    <div className="flex items-center gap-3">
                      <div className="flex size-11 items-center justify-center rounded-lg border border-border bg-secondary">
                        <Award className="size-5 text-gold" aria-hidden />
                      </div>
                      <div>
                        <p className="font-semibold">{account.firm_name}</p>
                        <p className="text-xs text-muted-foreground">
                          Since {formatDate(account.started_at)}
                        </p>
                      </div>
                    </div>
                    <Badge variant={meta.variant}>{meta.label}</Badge>
                  </CardHeader>
                  <CardContent>
                    <p className="font-mono text-3xl font-semibold tracking-tight">
                      {formatUsd(account.account_size)}
                    </p>
                    <dl className="mt-5 grid grid-cols-3 gap-4 border-t border-border/60 pt-5 text-sm">
                      <div>
                        <dt className="flex items-center gap-1 text-xs text-muted-foreground">
                          <BadgeCheck className="size-3.5" aria-hidden /> Phase
                        </dt>
                        <dd className="mt-1 font-medium">{account.phase ?? "—"}</dd>
                      </div>
                      <div>
                        <dt className="text-xs text-muted-foreground">Profit split</dt>
                        <dd className="mt-1 font-mono font-medium">
                          {account.profit_split ? `${account.profit_split}%` : "—"}
                        </dd>
                      </div>
                      <div>
                        <dt className="flex items-center gap-1 text-xs text-muted-foreground">
                          <TrendingUp className="size-3.5" aria-hidden /> Payouts
                        </dt>
                        <dd className="mt-1 font-mono font-medium">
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
        <Reveal className="mt-12">
          <p className="mx-auto max-w-2xl text-center text-sm leading-relaxed text-muted-foreground">
            Payout certificates and account verifications are shown live during
            streams and available to community members. Numbers on this page
            update as account status changes — including breaches, if they
            happen. That's the deal.
          </p>
        </Reveal>
      </Section>
    </>
  );
}
