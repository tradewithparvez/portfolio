import Link from "next/link";
import { CandlestickChart, Instagram, Send, Twitter, Youtube } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { footerNav, RISK_DISCLAIMER, siteConfig } from "@/lib/constants";

const socials = [
  { label: "YouTube", href: siteConfig.links.youtube, Icon: Youtube },
  { label: "X (Twitter)", href: siteConfig.links.x, Icon: Twitter },
  { label: "Instagram", href: siteConfig.links.instagram, Icon: Instagram },
  { label: "Telegram", href: siteConfig.links.telegram, Icon: Send },
];

export function Footer() {
  return (
    <footer className="border-t border-border/60 bg-card/30">
      <div className="container py-16">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_repeat(3,1fr)]">
          <div>
            <Link
              href="/"
              className="focus-ring inline-flex items-center gap-2 rounded-md text-lg font-semibold"
            >
              <CandlestickChart className="size-5 text-primary" aria-hidden />
              {siteConfig.name}
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Documented trades, transparent results and a community built on
              process over promises.
            </p>
            <div className="mt-6 flex gap-2">
              {socials.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="focus-ring rounded-lg border border-border p-2.5 text-muted-foreground transition-colors hover:border-white/20 hover:text-foreground"
                >
                  <Icon className="size-4" aria-hidden />
                </a>
              ))}
            </div>
          </div>

          {footerNav.map((group) => (
            <nav key={group.heading} aria-label={group.heading}>
              <p className="mb-4 text-sm font-medium text-foreground">
                {group.heading}
              </p>
              <ul className="space-y-2.5">
                {group.items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="focus-ring rounded-sm text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <Separator className="my-10 bg-border/60" />

        <p className="text-xs leading-relaxed text-muted-foreground/70">
          {RISK_DISCLAIMER}
        </p>
        <div className="mt-4 flex flex-col gap-1.5 text-xs text-muted-foreground/70 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {siteConfig.legalName} —{" "}
            {siteConfig.ownerName}. All rights reserved.
          </p>
          <p>Built and developed by {siteConfig.developerCredit}</p>
        </div>
      </div>
    </footer>
  );
}
