/**
 * Demo content rendered when Supabase is not configured or returns no rows.
 * It keeps the site fully browsable out of the box (and lets `next build`
 * statically generate every page). Replace by seeding real data —
 * see supabase/seed.sql.
 */

import type {
  Article,
  FundedAccount,
  LiveSession,
  Milestone,
  Prediction,
  Testimonial,
  Trade,
  TradingStats,
} from "@/lib/types";

const now = new Date();
const daysAgo = (n: number) =>
  new Date(now.getTime() - n * 86_400_000).toISOString();

export const fallbackStats: TradingStats = {
  totalTrades: 312,
  winRate: 58.3,
  avgR: 1.9,
  fundedCapital: 400_000,
  yearsActive: 6,
  totalPayouts: 47_500,
};

export const fallbackTrades: Trade[] = [
  {
    id: "t1",
    slug: "eurusd-london-breakout-retest",
    symbol: "EURUSD",
    market: "forex",
    direction: "long",
    outcome: "win",
    timeframe: "H1",
    entry_price: 1.0842,
    exit_price: 1.0918,
    stop_loss: 1.0815,
    take_profit: 1.092,
    risk_reward: 2.9,
    result_r: 2.8,
    setup_name: "London Breakout Retest",
    strategy_id: null,
    analysis:
      "Asian range held cleanly below prior-day value. London open swept the range low into H4 demand, then reclaimed the level — entered on the H1 close back above the range with stops under the sweep. Price expanded into the New York session and tagged the prior week's high, where I scaled out fully.\n\nWhat mattered here was patience: the first breakout at 07:00 failed, and skipping it kept the risk for the A+ version of the setup an hour later.",
    lessons:
      "The second test of a level after a liquidity sweep is consistently higher probability than the first breakout. Wait for the reclaim.",
    is_featured: true,
    status: "published",
    entered_at: daysAgo(3),
    exited_at: daysAgo(3),
    created_at: daysAgo(3),
    updated_at: daysAgo(3),
  },
  {
    id: "t2",
    slug: "nas100-open-drive-fade",
    symbol: "NAS100",
    market: "indices",
    direction: "short",
    outcome: "win",
    timeframe: "M15",
    entry_price: 21_480,
    exit_price: 21_302,
    stop_loss: 21_545,
    take_profit: 21_290,
    risk_reward: 2.9,
    result_r: 2.7,
    setup_name: "Opening Drive Fade",
    strategy_id: null,
    analysis:
      "NY open drove straight into the prior day's high with declining delta. Faded the first M15 rejection close with a stop above the wick high. Covered into the session VWAP as planned rather than hoping for a full reversal.",
    lessons:
      "Taking the planned target beats managing for the home run. The trade after this one setup is where discipline compounds.",
    is_featured: true,
    status: "published",
    entered_at: daysAgo(6),
    exited_at: daysAgo(6),
    created_at: daysAgo(6),
    updated_at: daysAgo(6),
  },
  {
    id: "t3",
    slug: "xauusd-h4-supply-rejection",
    symbol: "XAUUSD",
    market: "commodities",
    direction: "short",
    outcome: "loss",
    timeframe: "H4",
    entry_price: 2_412.5,
    exit_price: 2_421.8,
    stop_loss: 2_421.8,
    take_profit: 2_384.0,
    risk_reward: 3.1,
    result_r: -1.0,
    setup_name: "H4 Supply Rejection",
    strategy_id: null,
    analysis:
      "Shorted a clean H4 supply zone after a liquidity run above equal highs. Structure was valid, but DXY broke down mid-trade and gold squeezed straight through the zone. Stopped out at full risk — no averaging, no widening the stop.\n\nDocumented because losing trades executed correctly are the point of this journal: the process was right, the outcome wasn't.",
    lessons:
      "A correlated driver (DXY) invalidating mid-trade is a valid reason the setup fails. The stop did its job — one clean -1R, fully recoverable.",
    is_featured: true,
    status: "published",
    entered_at: daysAgo(9),
    exited_at: daysAgo(9),
    created_at: daysAgo(9),
    updated_at: daysAgo(9),
  },
  {
    id: "t4",
    slug: "btcusd-weekly-open-reclaim",
    symbol: "BTCUSD",
    market: "crypto",
    direction: "long",
    outcome: "win",
    timeframe: "H4",
    entry_price: 64_150,
    exit_price: 67_400,
    stop_loss: 62_900,
    take_profit: 67_800,
    risk_reward: 2.9,
    result_r: 2.6,
    setup_name: "Weekly Open Reclaim",
    strategy_id: null,
    analysis:
      "Monday sell-off swept the prior week's low, then Tuesday reclaimed the weekly open on strong H4 momentum. Long on the retest of the weekly open with invalidation below the sweep. Took profit into the prior range high.",
    lessons:
      "Weekly open reclaims after a failed breakdown remain one of the cleanest crypto setups — but only in trending regimes.",
    is_featured: false,
    status: "published",
    entered_at: daysAgo(13),
    exited_at: daysAgo(12),
    created_at: daysAgo(12),
    updated_at: daysAgo(12),
  },
  {
    id: "t5",
    slug: "gbpjpy-asia-range-breakeven",
    symbol: "GBPJPY",
    market: "forex",
    direction: "long",
    outcome: "breakeven",
    timeframe: "M15",
    entry_price: 198.42,
    exit_price: 198.45,
    stop_loss: 198.1,
    take_profit: 199.3,
    risk_reward: 2.8,
    result_r: 0.1,
    setup_name: "Asia Range Expansion",
    strategy_id: null,
    analysis:
      "Long on the Asia range break with London momentum. Price moved 1R in favor, stalled at a H1 supply I had marked but under-weighted, and reversed. Moved the stop to entry per the management rules and was taken out flat.",
    lessons:
      "When a setup targets through visible higher-timeframe supply, size down or skip. The management rules saved the trade from being a loss.",
    is_featured: false,
    status: "published",
    entered_at: daysAgo(16),
    exited_at: daysAgo(16),
    created_at: daysAgo(16),
    updated_at: daysAgo(16),
  },
  {
    id: "t6",
    slug: "us30-cpi-continuation",
    symbol: "US30",
    market: "indices",
    direction: "long",
    outcome: "win",
    timeframe: "M15",
    entry_price: 39_120,
    exit_price: 39_480,
    stop_loss: 38_990,
    take_profit: 39_500,
    risk_reward: 2.9,
    result_r: 2.8,
    setup_name: "Post-News Continuation",
    strategy_id: null,
    analysis:
      "No trade during the CPI print itself — rules forbid it. Once the initial spike settled and M15 built acceptance above the pre-news high, entered the continuation with stops under the post-news consolidation. Trend day delivered.",
    lessons:
      "The edge is never in the news candle. It's in the acceptance that forms after it.",
    is_featured: false,
    status: "published",
    entered_at: daysAgo(20),
    exited_at: daysAgo(20),
    created_at: daysAgo(20),
    updated_at: daysAgo(20),
  },
];

export const fallbackAccounts: FundedAccount[] = [
  {
    id: "a1",
    firm_name: "FTMO",
    account_size: 200_000,
    currency: "USD",
    status: "funded",
    phase: "Funded — Live",
    profit_split: 80,
    total_payouts: 24_600,
    started_at: "2023-04-01",
    certificate_url: null,
    sort_order: 1,
    is_visible: true,
    created_at: daysAgo(400),
  },
  {
    id: "a2",
    firm_name: "MyForexFunds",
    account_size: 100_000,
    currency: "USD",
    status: "payout",
    phase: "3 Payouts Received",
    profit_split: 85,
    total_payouts: 15_400,
    started_at: "2023-09-15",
    certificate_url: null,
    sort_order: 2,
    is_visible: true,
    created_at: daysAgo(300),
  },
  {
    id: "a3",
    firm_name: "The Funded Trader",
    account_size: 50_000,
    currency: "USD",
    status: "funded",
    phase: "Funded — Live",
    profit_split: 80,
    total_payouts: 7_500,
    started_at: "2024-02-01",
    certificate_url: null,
    sort_order: 3,
    is_visible: true,
    created_at: daysAgo(200),
  },
  {
    id: "a4",
    firm_name: "FTMO",
    account_size: 50_000,
    currency: "USD",
    status: "evaluation",
    phase: "Phase 2 — Verification",
    profit_split: null,
    total_payouts: 0,
    started_at: "2025-06-01",
    certificate_url: null,
    sort_order: 4,
    is_visible: true,
    created_at: daysAgo(50),
  },
];

export const fallbackMilestones: Milestone[] = [
  {
    id: "m1",
    year: "2019",
    title: "First chart, first losses",
    description:
      "Discovered trading, blew two small accounts in six months, and learned the most expensive lesson first: without risk management, analysis is irrelevant.",
    sort_order: 1,
  },
  {
    id: "m2",
    year: "2020",
    title: "Back to zero — on purpose",
    description:
      "Stopped trading live entirely. Spent a full year on demo building one strategy, one market, one session — and a journal for every single trade.",
    sort_order: 2,
  },
  {
    id: "m3",
    year: "2021",
    title: "First consistently profitable quarter",
    description:
      "Three consecutive green months on a small live account. Small numbers, but the equity curve finally reflected a process instead of luck.",
    sort_order: 3,
  },
  {
    id: "m4",
    year: "2022",
    title: "First funded challenge passed",
    description:
      "Passed a $50K evaluation on the first attempt using the exact rules from the journal. Failed the next one by overtrading — and documented that too.",
    sort_order: 4,
  },
  {
    id: "m5",
    year: "2023",
    title: "$300K in funded capital",
    description:
      "Scaled to multiple funded accounts across two firms. First meaningful payouts, and the discipline systems that made them repeatable.",
    sort_order: 5,
  },
  {
    id: "m6",
    year: "2024",
    title: "Teaching in public",
    description:
      "Started publishing every trade — wins and losses — plus weekly outlooks and live sessions. The community grew around transparency, not signals.",
    sort_order: 6,
  },
  {
    id: "m7",
    year: "2025",
    title: "Building the next chapter",
    description:
      "Mentorship, structured education and research — turning six years of documented screen time into something others can actually learn from.",
    sort_order: 7,
  },
];

export const fallbackPredictions: Prediction[] = [
  {
    id: "p1",
    slug: "eurusd-weekly-bias-higher",
    symbol: "EURUSD",
    market: "forex",
    direction: "long",
    thesis:
      "Weekly closed back inside the prior range after sweeping the quarterly low. As long as 1.0780 holds, I'm looking for a rotation toward the range high at 1.0980.",
    invalidation_level: "Daily close below 1.0780",
    target_level: "1.0980",
    status: "active",
    published_at: daysAgo(2),
    resolved_at: null,
    outcome_notes: null,
    created_at: daysAgo(2),
  },
  {
    id: "p2",
    slug: "btc-range-resolution",
    symbol: "BTCUSD",
    market: "crypto",
    direction: "long",
    thesis:
      "Three weeks of compression under the range high with higher lows. Acceptance above 68.5K opens the prior all-time-high region. No position without the breakout — this is a level map, not a signal.",
    invalidation_level: "Weekly close below 61,200",
    target_level: "72,800",
    status: "hit",
    published_at: daysAgo(21),
    resolved_at: daysAgo(9),
    outcome_notes:
      "Breakout triggered on day 12 and reached the target within a week. Full write-up in the journal.",
    created_at: daysAgo(21),
  },
  {
    id: "p3",
    slug: "gold-supply-test",
    symbol: "XAUUSD",
    market: "commodities",
    direction: "short",
    thesis:
      "Gold tapped a fresh weekly supply after an extended run. Expecting at least a corrective leg toward 2,340 while price stays below 2,425.",
    invalidation_level: "Daily close above 2,425",
    target_level: "2,340",
    status: "invalidated",
    published_at: daysAgo(15),
    resolved_at: daysAgo(10),
    outcome_notes:
      "DXY breakdown invalidated the idea within three sessions. Logged, marked, moved on — the invalidation level did exactly its job.",
    created_at: daysAgo(15),
  },
  {
    id: "p4",
    slug: "nas100-earnings-rotation",
    symbol: "NAS100",
    market: "indices",
    direction: "long",
    thesis:
      "Index holding the monthly open despite heavy earnings week. Dips into 21,050–21,150 remain buyable while that zone holds, targeting a retest of the highs.",
    invalidation_level: "H4 close below 20,980",
    target_level: "21,690",
    status: "active",
    published_at: daysAgo(4),
    resolved_at: null,
    outcome_notes: null,
    created_at: daysAgo(4),
  },
];

export const fallbackTestimonials: Testimonial[] = [
  {
    id: "te1",
    author_name: "Daniel K.",
    author_role: "Community member since 2024",
    quote:
      "The first trading account I've ever seen posted with the losses left in. That's why I stayed — the process is real, and learning it changed how I trade.",
    avatar_url: null,
    rating: 5,
    is_visible: true,
    sort_order: 1,
    created_at: daysAgo(90),
  },
  {
    id: "te2",
    author_name: "Amira S.",
    author_role: "Funded trader, $100K",
    quote:
      "I passed my evaluation using the risk framework from the strategy breakdowns. No signals, no shortcuts — just a repeatable process explained properly.",
    avatar_url: null,
    rating: 5,
    is_visible: true,
    sort_order: 2,
    created_at: daysAgo(120),
  },
  {
    id: "te3",
    author_name: "Tom W.",
    author_role: "Mentorship student",
    quote:
      "The journal reviews were brutal in the best way. Six months in, my win rate barely changed — but my average loss halved. That's when it clicked.",
    avatar_url: null,
    rating: 5,
    is_visible: true,
    sort_order: 3,
    created_at: daysAgo(150),
  },
  {
    id: "te4",
    author_name: "Lena M.",
    author_role: "Community member",
    quote:
      "Most trading content is noise. This is the only outlook I read every week, because every call is tracked afterwards — including the wrong ones.",
    avatar_url: null,
    rating: 5,
    is_visible: true,
    sort_order: 4,
    created_at: daysAgo(60),
  },
];

export const fallbackArticles: Article[] = [
  {
    id: "b1",
    slug: "why-i-publish-my-losing-trades",
    title: "Why I Publish My Losing Trades",
    excerpt:
      "Transparency isn't a marketing angle — it's the only honest way to teach trading. Here's what publishing every loss for two years taught me.",
    content:
      "## The problem with highlight reels\n\nEvery trading feed is a highlight reel. Screenshots of wins, silence on losses. The result is a generation of traders who think losing means failing.\n\nA real edge is a statistical one: it loses often, by design. My last hundred documented trades include forty-one losers. The account still grew, because the average winner is roughly twice the average loser.\n\n## What the journal actually measures\n\nI don't journal to remember trades. I journal to answer three questions:\n\n1. Did I take only A-setups?\n2. Did I execute the plan as written?\n3. Did I size correctly for the account state?\n\nOutcome isn't on the list. A profitable trade that broke the rules gets a red flag; a losing trade executed perfectly gets a green one.\n\n## Why this matters for you\n\nIf you're learning from anyone — me included — demand to see the losses. Anyone who won't show them is selling a story, not a skill.",
    cover_image_url: null,
    category: "Mindset",
    tags: ["transparency", "journaling", "process"],
    reading_minutes: 6,
    status: "published",
    published_at: daysAgo(7),
    author_id: null,
    created_at: daysAgo(7),
    updated_at: daysAgo(7),
  },
  {
    id: "b2",
    slug: "risk-per-trade-the-only-setting-that-matters",
    title: "Risk Per Trade: The Only Setting That Matters",
    excerpt:
      "Strategy debates are entertainment. Position sizing is survival. A practical framework for fixed-fractional risk on funded accounts.",
    content:
      "## Survive first\n\nA 58% win rate with 2R winners is a fantastic edge — and it will still produce six-loss streaks several times a year. At 3% risk per trade, that streak is an 18% drawdown and a breached funded account. At 0.75%, it's a bad week.\n\n## The framework\n\n- **Base risk:** 0.75% of account per trade.\n- **Reduced risk (0.5%):** after two consecutive losses, or in the last week of an evaluation.\n- **Increased risk (1%):** only on A+ setups, only when the account is above its high-water mark.\n- **Daily stop:** two losses, done for the day. No exceptions.\n\n## Why funded accounts change the math\n\nProp firm drawdown rules are tighter than personal-account intuition. A 10% total drawdown limit means your real risk budget is about half of what feels natural. Size for the rules, not for the profit target.",
    cover_image_url: null,
    category: "Risk Management",
    tags: ["risk", "funded accounts", "position sizing"],
    reading_minutes: 8,
    status: "published",
    published_at: daysAgo(18),
    author_id: null,
    created_at: daysAgo(18),
    updated_at: daysAgo(18),
  },
  {
    id: "b3",
    slug: "one-setup-one-session-one-market",
    title: "One Setup, One Session, One Market",
    excerpt:
      "The fastest path from inconsistent to consistent isn't more knowledge — it's radical reduction. How constraint built my edge.",
    content:
      "## Addition is easy, subtraction is edge\n\nMy worst year, I traded four markets across three sessions with a dozen setups. My first profitable year, I traded EURUSD, London session, one breakout model. Nothing else.\n\n## Why constraints work\n\nSample size. One setup traded fifty times produces data you can act on: expectancy, best conditions, failure modes. Twelve setups traded four times each produce anecdotes.\n\n## How to choose your one setup\n\nPick the setup you can screenshot fifty historical examples of in one evening. If you can't find fifty, the pattern isn't frequent enough to build a career on.\n\nThen give it a season — a full quarter, journaled, before you're allowed to change anything.",
    cover_image_url: null,
    category: "Process",
    tags: ["strategy", "focus", "consistency"],
    reading_minutes: 5,
    status: "published",
    published_at: daysAgo(30),
    author_id: null,
    created_at: daysAgo(30),
    updated_at: daysAgo(30),
  },
];

export const fallbackResearch: Article[] = [
  {
    id: "r1",
    slug: "london-session-breakout-statistics-2025",
    title: "London Session Breakout Statistics — 400 Trade Sample",
    excerpt:
      "A quantitative review of every London breakout setup I tracked across 2024–2025: win rate by day, by range size, and by pre-session bias.",
    content:
      "## Method\n\n400 qualifying setups logged between January 2024 and June 2025 on EURUSD and GBPUSD. A qualifying setup requires an Asian range under 40 pips and a sweep of one side before 09:00 London.\n\n## Headline numbers\n\n- Overall win rate to 2R target: **54%**\n- Win rate when the sweep aligned with the daily bias: **63%**\n- Win rate against the daily bias: **41%**\n- Tuesday–Thursday outperformed Monday/Friday by 9 points.\n\n## The practical takeaway\n\nThe filter that matters most is alignment with the higher-timeframe draw. Taking only aligned setups cuts trade frequency by 40% and raises expectancy per trade by more than half.",
    cover_image_url: null,
    category: "Quantitative",
    tags: ["statistics", "london session", "breakouts"],
    reading_minutes: 12,
    status: "published",
    published_at: daysAgo(12),
    author_id: null,
    created_at: daysAgo(12),
    updated_at: daysAgo(12),
  },
  {
    id: "r2",
    slug: "prop-firm-drawdown-rules-compared",
    title: "Prop Firm Drawdown Rules Compared (2025 Edition)",
    excerpt:
      "Trailing vs. static drawdown, daily loss calculations and payout policies across the major firms — and how each one should change your risk model.",
    content:
      "## Why the fine print is the strategy\n\nTwo firms offering \"$100K accounts with 10% drawdown\" can imply completely different risk budgets once you read how drawdown is measured. Trailing drawdown that locks at breakeven effectively halves your usable risk in the early weeks.\n\n## Comparison highlights\n\n- **Static drawdown** firms allow steady fixed-fractional sizing from day one.\n- **Trailing (EOD)** requires banking a buffer before trading normal size.\n- **Trailing (intraday high-water)** is the most restrictive — open-trade profit counts against you.\n\n## Sizing implications\n\nFor trailing intraday rules, I cap risk at 0.5% until a 4% buffer exists. For static rules, 0.75% from the start is sustainable with a two-loss daily stop.",
    cover_image_url: null,
    category: "Funded Trading",
    tags: ["prop firms", "risk", "drawdown"],
    reading_minutes: 10,
    status: "published",
    published_at: daysAgo(25),
    author_id: null,
    created_at: daysAgo(25),
    updated_at: daysAgo(25),
  },
  {
    id: "r3",
    slug: "news-volatility-acceptance-model",
    title: "Trading After the News: An Acceptance Model",
    excerpt:
      "Why the candle after the spike matters more than the spike. Defining 'acceptance' objectively and backtesting it across 18 months of CPI and NFP releases.",
    content:
      "## Defining acceptance\n\nAcceptance = two consecutive M15 closes beyond the pre-news range extreme, with the second candle's low (for longs) holding above the extreme.\n\n## Results across 38 releases\n\nContinuation trades taken only after acceptance formed reached a 2R target 61% of the time. Trades taken inside the news candle itself — the control group — hit 2R just 33% of the time with triple the average adverse excursion.\n\n## Rules derived\n\n1. No orders in the book during tier-1 releases.\n2. No entries for 15 minutes after the print, minimum.\n3. Entry only on acceptance as defined above; skip the day if it never forms.",
    cover_image_url: null,
    category: "Quantitative",
    tags: ["news trading", "volatility", "backtest"],
    reading_minutes: 9,
    status: "published",
    published_at: daysAgo(40),
    author_id: null,
    created_at: daysAgo(40),
    updated_at: daysAgo(40),
  },
];

export const fallbackLiveSessions: LiveSession[] = [
  {
    id: "l1",
    title: "London Session Live — Levels & Execution",
    description:
      "Marking the week's levels live, then trading the London open with full commentary on every decision — including the ones that end in no trade at all.",
    youtube_video_id: null,
    scheduled_at: new Date(now.getTime() + 2 * 86_400_000).toISOString(),
    duration_minutes: 120,
    is_live: false,
    created_at: daysAgo(5),
  },
  {
    id: "l2",
    title: "Weekly Outlook — Majors, Gold & Indices",
    description:
      "Sunday map for the week ahead: levels, scenarios and invalidations for every market I'll be watching. Recorded and reviewed the following Sunday.",
    youtube_video_id: null,
    scheduled_at: new Date(now.getTime() + 5 * 86_400_000).toISOString(),
    duration_minutes: 60,
    is_live: false,
    created_at: daysAgo(5),
  },
];
