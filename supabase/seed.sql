-- ============================================================================
-- seed.sql — Optional starter content (mirrors the app's demo fallback data).
-- Run after migrations. Safe to re-run: uses upserts on unique keys.
-- ============================================================================

insert into public.milestones (year, title, description, sort_order) values
  ('2019', 'First chart, first losses',
   'Discovered trading, blew two small accounts in six months, and learned the most expensive lesson first: without risk management, analysis is irrelevant.', 1),
  ('2020', 'Back to zero — on purpose',
   'Stopped trading live entirely. Spent a full year on demo building one strategy, one market, one session — and a journal for every single trade.', 2),
  ('2021', 'First consistently profitable quarter',
   'Three consecutive green months on a small live account. Small numbers, but the equity curve finally reflected a process instead of luck.', 3),
  ('2022', 'First funded challenge passed',
   'Passed a $50K evaluation on the first attempt using the exact rules from the journal. Failed the next one by overtrading — and documented that too.', 4),
  ('2023', '$300K in funded capital',
   'Scaled to multiple funded accounts across two firms. First meaningful payouts, and the discipline systems that made them repeatable.', 5),
  ('2024', 'Teaching in public',
   'Started publishing every trade — wins and losses — plus weekly outlooks and live sessions. The community grew around transparency, not signals.', 6),
  ('2025', 'Building the next chapter',
   'Mentorship, structured education and research — turning six years of documented screen time into something others can actually learn from.', 7);

insert into public.funded_accounts
  (firm_name, account_size, status, phase, profit_split, total_payouts, started_at, sort_order) values
  ('FTMO', 200000, 'funded', 'Funded — Live', 80, 24600, '2023-04-01', 1),
  ('MyForexFunds', 100000, 'payout', '3 Payouts Received', 85, 15400, '2023-09-15', 2),
  ('The Funded Trader', 50000, 'funded', 'Funded — Live', 80, 7500, '2024-02-01', 3),
  ('FTMO', 50000, 'evaluation', 'Phase 2 — Verification', null, 0, '2025-06-01', 4);

insert into public.trades
  (slug, symbol, market, direction, outcome, timeframe, entry_price, exit_price,
   stop_loss, take_profit, risk_reward, result_r, setup_name, analysis, lessons,
   is_featured, status, entered_at, exited_at) values
  ('eurusd-london-breakout-retest', 'EURUSD', 'forex', 'long', 'win', 'H1',
   1.0842, 1.0918, 1.0815, 1.0920, 2.9, 2.8, 'London Breakout Retest',
   E'Asian range held cleanly below prior-day value. London open swept the range low into H4 demand, then reclaimed the level — entered on the H1 close back above the range with stops under the sweep.\n\nWhat mattered here was patience: the first breakout at 07:00 failed, and skipping it kept the risk for the A+ version of the setup an hour later.',
   'The second test of a level after a liquidity sweep is consistently higher probability than the first breakout. Wait for the reclaim.',
   true, 'published', now() - interval '3 days', now() - interval '3 days'),
  ('nas100-open-drive-fade', 'NAS100', 'indices', 'short', 'win', 'M15',
   21480, 21302, 21545, 21290, 2.9, 2.7, 'Opening Drive Fade',
   'NY open drove straight into the prior day''s high with declining delta. Faded the first M15 rejection close with a stop above the wick high. Covered into the session VWAP as planned.',
   'Taking the planned target beats managing for the home run.',
   true, 'published', now() - interval '6 days', now() - interval '6 days'),
  ('xauusd-h4-supply-rejection', 'XAUUSD', 'commodities', 'short', 'loss', 'H4',
   2412.5, 2421.8, 2421.8, 2384.0, 3.1, -1.0, 'H4 Supply Rejection',
   E'Shorted a clean H4 supply zone after a liquidity run above equal highs. Structure was valid, but DXY broke down mid-trade and gold squeezed straight through the zone. Stopped out at full risk — no averaging, no widening the stop.\n\nDocumented because losing trades executed correctly are the point of this journal.',
   'A correlated driver invalidating mid-trade is a valid reason the setup fails. One clean -1R, fully recoverable.',
   true, 'published', now() - interval '9 days', now() - interval '9 days');

insert into public.predictions
  (slug, symbol, market, direction, thesis, invalidation_level, target_level,
   status, published_at, resolved_at, outcome_notes) values
  ('eurusd-weekly-bias-higher', 'EURUSD', 'forex', 'long',
   'Weekly closed back inside the prior range after sweeping the quarterly low. As long as 1.0780 holds, I''m looking for a rotation toward the range high at 1.0980.',
   'Daily close below 1.0780', '1.0980', 'active', now() - interval '2 days', null, null),
  ('btc-range-resolution', 'BTCUSD', 'crypto', 'long',
   'Three weeks of compression under the range high with higher lows. Acceptance above 68.5K opens the prior all-time-high region. No position without the breakout.',
   'Weekly close below 61,200', '72,800', 'hit',
   now() - interval '21 days', now() - interval '9 days',
   'Breakout triggered on day 12 and reached the target within a week. Full write-up in the journal.'),
  ('gold-supply-test', 'XAUUSD', 'commodities', 'short',
   'Gold tapped a fresh weekly supply after an extended run. Expecting at least a corrective leg toward 2,340 while price stays below 2,425.',
   'Daily close above 2,425', '2,340', 'invalidated',
   now() - interval '15 days', now() - interval '10 days',
   'DXY breakdown invalidated the idea within three sessions. Logged, marked, moved on.');

insert into public.testimonials
  (author_name, author_role, quote, rating, is_visible, sort_order) values
  ('Daniel K.', 'Community member since 2024',
   'The first trading account I''ve ever seen posted with the losses left in. That''s why I stayed — the process is real, and learning it changed how I trade.', 5, true, 1),
  ('Amira S.', 'Funded trader, $100K',
   'I passed my evaluation using the risk framework from the strategy breakdowns. No signals, no shortcuts — just a repeatable process explained properly.', 5, true, 2),
  ('Tom W.', 'Mentorship student',
   'The journal reviews were brutal in the best way. Six months in, my win rate barely changed — but my average loss halved. That''s when it clicked.', 5, true, 3);

insert into public.site_settings (key, value) values
  ('site_tagline', 'Process over promises. Proof over hype.'),
  ('community_member_count', '12000'),
  ('newsletter_blurb', 'One honest email a week — no noise.')
on conflict (key) do update set value = excluded.value, updated_at = now();
