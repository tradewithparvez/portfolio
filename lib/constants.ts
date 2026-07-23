/**
 * Central site configuration. Update this file to rebrand the entire site —
 * name, links and navigation are consumed everywhere from here.
 */

export const siteConfig = {
  name: "Invest with Parvez",
  ownerName: "Md. Parvez Hossain",
  developerCredit: "Muhammad Sabbir Hossain",
  legalName: "Invest with Parvez",
  title: "Invest with Parvez — Md. Parvez Hossain, Professional Trader",
  description:
    "Documented trades, funded accounts and a transparent trading process. Education, market outlooks and a community built on process over promises.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://parvez.trade",
  locale: "en_US",
  links: {
    youtube: "https://youtube.com/@parvez",
    x: "https://x.com/parvez",
    instagram: "https://instagram.com/parvez",
    discord: "https://discord.gg/parvez",
    telegram: "https://t.me/parvez",
  },
} as const;

export interface NavItem {
  label: string;
  href: string;
  description?: string;
}

/** Primary desktop navigation — deliberately short. */
export const mainNav: NavItem[] = [
  { label: "Journal", href: "/journal" },
  { label: "Accounts", href: "/funded-accounts" },
  { label: "Strategy", href: "/strategy" },
  { label: "Outlook", href: "/market-outlook" },
  { label: "Research", href: "/research" },
  { label: "Blog", href: "/blog" },
  { label: "Live", href: "/live" },
];

/** Full sitemap, grouped — used by the footer and the mobile menu. */
export const footerNav: { heading: string; items: NavItem[] }[] = [
  {
    heading: "Trading",
    items: [
      { label: "Trade Journal", href: "/journal" },
      { label: "Funded Accounts", href: "/funded-accounts" },
      { label: "Trading Strategy", href: "/strategy" },
      { label: "Market Outlook", href: "/market-outlook" },
      { label: "Live Trading", href: "/live" },
    ],
  },
  {
    heading: "Learn",
    items: [
      { label: "Research", href: "/research" },
      { label: "Blog", href: "/blog" },
      { label: "Motivation", href: "/motivation" },
      { label: "Investment", href: "/investment" },
    ],
  },
  {
    heading: "About",
    items: [
      { label: "About Me", href: "/about" },
      { label: "Trading Journey", href: "/journey" },
      { label: "Community", href: "/community" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

export const RISK_DISCLAIMER =
  "Trading involves substantial risk of loss and is not suitable for every investor. Past performance is not indicative of future results. Nothing on this site is financial advice — all content is for education and documentation only.";
