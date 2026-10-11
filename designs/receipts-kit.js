/* Receipts mockup kit: sample data (designs/donnees-exemple.json, verbatim) + formatters + chart geometry. */
(function () {
var D = {
 "_note": "Fictional data for design mockups. Internally consistent: every metric is computed from the same series. 'Today' is 2026-10-10. Prices are invented.",
 "today": "2026-10-10",
 "method": {
  "fee_pct_per_fill": 0.1,
  "slippage_bps": {
   "BTC and ETH": 5,
   "other pairs": 15
  },
  "rank_min_days": 90,
  "rank_min_fills": 20,
  "public_log_delay_hours": 24,
  "max_active_bots_per_developer": 3,
  "virtual_capital_usdt": 10000,
  "benchmark": "Buy-and-hold BTC over the same days as the bot",
  "annualization_days": 365,
  "equity_marked_at": "00:00 UTC"
 },
 "ranked_bots": [
  {
   "name": "Momentum Ladder",
   "slug": "momentum-ladder",
   "developer": "kestrel_q",
   "market": "BTC, ETH",
   "started": "2026-03-14",
   "days_live": 210,
   "fills": 189,
   "return_pct": 30.2,
   "max_drawdown_pct": -12.5,
   "sharpe": 1.64,
   "btc_same_period": {
    "return_pct": 6.2,
    "max_drawdown_pct": -28.4,
    "sharpe": 0.46
   },
   "status": "ranked",
   "rank_by_sharpe": 1
  },
  {
   "name": "Night Shift",
   "slug": "night-shift",
   "developer": "b_sato",
   "market": "ETH",
   "started": "2026-05-07",
   "days_live": 156,
   "fills": 93,
   "return_pct": 19.4,
   "max_drawdown_pct": -13.0,
   "sharpe": 1.49,
   "btc_same_period": {
    "return_pct": -7.3,
    "max_drawdown_pct": -28.4,
    "sharpe": -0.08
   },
   "status": "ranked",
   "rank_by_sharpe": 2
  },
  {
   "name": "Range Keeper",
   "slug": "range-keeper",
   "developer": "ana_builds",
   "market": "BTC",
   "started": "2026-02-08",
   "days_live": 244,
   "fills": 134,
   "return_pct": 16.4,
   "max_drawdown_pct": -12.0,
   "sharpe": 1.2,
   "btc_same_period": {
    "return_pct": 2.8,
    "max_drawdown_pct": -28.4,
    "sharpe": 0.34
   },
   "status": "ranked",
   "rank_by_sharpe": 3
  },
  {
   "name": "Volatility Gate",
   "slug": "volatility-gate",
   "developer": "okonkwo",
   "market": "12 pairs",
   "started": "2026-04-14",
   "days_live": 179,
   "fills": 161,
   "return_pct": 21.2,
   "max_drawdown_pct": -21.3,
   "sharpe": 1.15,
   "btc_same_period": {
    "return_pct": 9.8,
    "max_drawdown_pct": -28.4,
    "sharpe": 0.63
   },
   "status": "ranked",
   "rank_by_sharpe": 4
  },
  {
   "name": "Quiet Carry",
   "slug": "quiet-carry",
   "developer": "lowfreq",
   "market": "BTC",
   "started": "2025-09-17",
   "days_live": 388,
   "fills": 213,
   "return_pct": 13.3,
   "max_drawdown_pct": -7.4,
   "sharpe": 1.02,
   "btc_same_period": {
    "return_pct": -39.3,
    "max_drawdown_pct": -51.5,
    "sharpe": -0.64
   },
   "status": "ranked",
   "rank_by_sharpe": 5
  },
  {
   "name": "Slow Hand",
   "slug": "slow-hand",
   "developer": "mbeki_dev",
   "market": "BTC",
   "started": "2026-07-05",
   "days_live": 97,
   "fills": 53,
   "return_pct": 2.7,
   "max_drawdown_pct": -14.4,
   "sharpe": 0.47,
   "btc_same_period": {
    "return_pct": -3.5,
    "max_drawdown_pct": -23.9,
    "sharpe": 0.02
   },
   "status": "ranked",
   "rank_by_sharpe": 6
  },
  {
   "name": "Basis Drift",
   "slug": "basis-drift",
   "developer": "fenwick",
   "market": "BTC, SOL",
   "started": "2026-05-30",
   "days_live": 133,
   "fills": 119,
   "return_pct": 1.3,
   "max_drawdown_pct": -19.2,
   "sharpe": 0.27,
   "btc_same_period": {
    "return_pct": 4.5,
    "max_drawdown_pct": -28.4,
    "sharpe": 0.49
   },
   "status": "ranked",
   "rank_by_sharpe": 7
  },
  {
   "name": "Trend Ferry",
   "slug": "trend-ferry",
   "developer": "tidepool",
   "market": "6 pairs",
   "started": "2025-12-13",
   "days_live": 301,
   "fills": 270,
   "return_pct": -12.7,
   "max_drawdown_pct": -45.7,
   "sharpe": -0.16,
   "btc_same_period": {
    "return_pct": -19.1,
    "max_drawdown_pct": -34.8,
    "sharpe": -0.26
   },
   "status": "ranked",
   "rank_by_sharpe": 8
  }
 ],
 "provisional_bots": [
  {
   "name": "Funding Watch",
   "slug": "funding-watch",
   "developer": "r_okafor",
   "market": "BTC",
   "started": "2026-07-28",
   "days_live": 74,
   "fills": 31,
   "return_pct": 7.7,
   "max_drawdown_pct": -8.9,
   "eligible_on": "2026-10-26",
   "status": "provisional"
  },
  {
   "name": "Small Steps",
   "slug": "small-steps",
   "developer": "lina_q",
   "market": "ETH",
   "started": "2026-08-13",
   "days_live": 58,
   "fills": 17,
   "return_pct": 5.8,
   "max_drawdown_pct": -7.8,
   "eligible_on": "2026-11-11",
   "status": "provisional"
  },
  {
   "name": "Gap Fill",
   "slug": "gap-fill",
   "developer": "jtorres",
   "market": "4 pairs",
   "started": "2026-08-30",
   "days_live": 41,
   "fills": 26,
   "return_pct": 22.2,
   "max_drawdown_pct": -7.7,
   "eligible_on": "2026-11-28",
   "status": "provisional"
  },
  {
   "name": "Weekend Fade",
   "slug": "weekend-fade",
   "developer": "hollis",
   "market": "BTC",
   "started": "2026-09-17",
   "days_live": 23,
   "fills": 9,
   "return_pct": -1.0,
   "max_drawdown_pct": -9.2,
   "eligible_on": "2026-12-16",
   "status": "provisional"
  },
  {
   "name": "Second Wind",
   "slug": "second-wind",
   "developer": "p_ndiaye",
   "market": "SOL",
   "started": "2026-10-01",
   "days_live": 9,
   "fills": 3,
   "return_pct": 6.9,
   "max_drawdown_pct": -6.7,
   "eligible_on": "2026-12-30",
   "status": "provisional"
  }
 ],
 "retired_bots": [
  {
   "name": "Ladder v1",
   "slug": "ladder-v1",
   "developer": "kestrel_q",
   "market": "BTC",
   "started": "2025-10-23",
   "retired_on": "2026-02-20",
   "days_live": 120,
   "fills": 88,
   "return_pct": -22.0,
   "max_drawdown_pct": -29.9,
   "sharpe": -1.86,
   "status": "retired",
   "retired_note": "Positions closed at the next candle open on 2026-02-20. The record is frozen and stays public."
  }
 ],
 "bot_detail": {
  "slug": "momentum-ladder",
  "name": "Momentum Ladder",
  "developer": "kestrel_q",
  "description": "Rotates between BTC and ETH by 20-day momentum, long only, rebalanced on signal.",
  "link": "https://example.com/momentum-ladder",
  "public_id": "bot_7Hq2",
  "fees_and_slippage_paid_pct": -2.8,
  "btc_fees_and_slippage_paid_pct": -0.15,
  "time_in_market_pct": 81,
  "annualized": {
   "return_pct": 58.2,
   "volatility_pct": 30.9,
   "sharpe": 1.64,
   "sortino": 2.48,
   "calmar": 4.66
  },
  "equity_daily": [
   {
    "date": "2026-03-14",
    "bot_equity": 10000.0,
    "btc_equity": 10000.0,
    "bot_drawdown_pct": 0.0,
    "btc_drawdown_pct": 0.0
   },
   {
    "date": "2026-03-15",
    "bot_equity": 10371.97,
    "btc_equity": 10448.03,
    "bot_drawdown_pct": 0.0,
    "btc_drawdown_pct": 0.0
   },
   {
    "date": "2026-03-16",
    "bot_equity": 10442.18,
    "btc_equity": 10489.65,
    "bot_drawdown_pct": 0.0,
    "btc_drawdown_pct": 0.0
   },
   {
    "date": "2026-03-17",
    "bot_equity": 10466.68,
    "btc_equity": 10605.6,
    "bot_drawdown_pct": 0.0,
    "btc_drawdown_pct": 0.0
   },
   {
    "date": "2026-03-18",
    "bot_equity": 10488.27,
    "btc_equity": 10821.99,
    "bot_drawdown_pct": 0.0,
    "btc_drawdown_pct": 0.0
   },
   {
    "date": "2026-03-19",
    "bot_equity": 10356.09,
    "btc_equity": 10639.72,
    "bot_drawdown_pct": -1.26,
    "btc_drawdown_pct": -1.68
   },
   {
    "date": "2026-03-20",
    "bot_equity": 10271.61,
    "btc_equity": 10343.6,
    "bot_drawdown_pct": -2.07,
    "btc_drawdown_pct": -4.42
   },
   {
    "date": "2026-03-21",
    "bot_equity": 10373.58,
    "btc_equity": 9780.75,
    "bot_drawdown_pct": -1.09,
    "btc_drawdown_pct": -9.62
   },
   {
    "date": "2026-03-22",
    "bot_equity": 10256.21,
    "btc_equity": 10105.87,
    "bot_drawdown_pct": -2.21,
    "btc_drawdown_pct": -6.62
   },
   {
    "date": "2026-03-23",
    "bot_equity": 10162.57,
    "btc_equity": 9918.95,
    "bot_drawdown_pct": -3.11,
    "btc_drawdown_pct": -8.34
   },
   {
    "date": "2026-03-24",
    "bot_equity": 10318.97,
    "btc_equity": 9763.37,
    "bot_drawdown_pct": -1.61,
    "btc_drawdown_pct": -9.78
   },
   {
    "date": "2026-03-25",
    "bot_equity": 10206.65,
    "btc_equity": 9758.15,
    "bot_drawdown_pct": -2.69,
    "btc_drawdown_pct": -9.83
   },
   {
    "date": "2026-03-26",
    "bot_equity": 10326.7,
    "btc_equity": 10285.05,
    "bot_drawdown_pct": -1.54,
    "btc_drawdown_pct": -4.96
   },
   {
    "date": "2026-03-27",
    "bot_equity": 10104.88,
    "btc_equity": 9808.17,
    "bot_drawdown_pct": -3.66,
    "btc_drawdown_pct": -9.37
   },
   {
    "date": "2026-03-28",
    "bot_equity": 10183.01,
    "btc_equity": 9877.14,
    "bot_drawdown_pct": -2.91,
    "btc_drawdown_pct": -8.73
   },
   {
    "date": "2026-03-29",
    "bot_equity": 9823.89,
    "btc_equity": 9774.53,
    "bot_drawdown_pct": -6.33,
    "btc_drawdown_pct": -9.68
   },
   {
    "date": "2026-03-30",
    "bot_equity": 9927.45,
    "btc_equity": 9917.83,
    "bot_drawdown_pct": -5.35,
    "btc_drawdown_pct": -8.35
   },
   {
    "date": "2026-03-31",
    "bot_equity": 9832.87,
    "btc_equity": 9439.08,
    "bot_drawdown_pct": -6.25,
    "btc_drawdown_pct": -12.78
   },
   {
    "date": "2026-04-01",
    "bot_equity": 9780.05,
    "btc_equity": 9340.52,
    "bot_drawdown_pct": -6.75,
    "btc_drawdown_pct": -13.69
   },
   {
    "date": "2026-04-02",
    "bot_equity": 9615.44,
    "btc_equity": 9555.31,
    "bot_drawdown_pct": -8.32,
    "btc_drawdown_pct": -11.7
   },
   {
    "date": "2026-04-03",
    "bot_equity": 9985.31,
    "btc_equity": 9960.41,
    "bot_drawdown_pct": -4.8,
    "btc_drawdown_pct": -7.96
   },
   {
    "date": "2026-04-04",
    "bot_equity": 10091.02,
    "btc_equity": 10392.81,
    "bot_drawdown_pct": -3.79,
    "btc_drawdown_pct": -3.97
   },
   {
    "date": "2026-04-05",
    "bot_equity": 9858.64,
    "btc_equity": 10156.05,
    "bot_drawdown_pct": -6.0,
    "btc_drawdown_pct": -6.15
   },
   {
    "date": "2026-04-06",
    "bot_equity": 9741.18,
    "btc_equity": 10174.09,
    "bot_drawdown_pct": -7.12,
    "btc_drawdown_pct": -5.99
   },
   {
    "date": "2026-04-07",
    "bot_equity": 9577.0,
    "btc_equity": 10146.96,
    "bot_drawdown_pct": -8.69,
    "btc_drawdown_pct": -6.24
   },
   {
    "date": "2026-04-08",
    "bot_equity": 9582.35,
    "btc_equity": 9772.9,
    "bot_drawdown_pct": -8.64,
    "btc_drawdown_pct": -9.69
   },
   {
    "date": "2026-04-09",
    "bot_equity": 9631.85,
    "btc_equity": 9395.78,
    "bot_drawdown_pct": -8.17,
    "btc_drawdown_pct": -13.18
   },
   {
    "date": "2026-04-10",
    "bot_equity": 9662.32,
    "btc_equity": 9590.62,
    "bot_drawdown_pct": -7.87,
    "btc_drawdown_pct": -11.38
   },
   {
    "date": "2026-04-11",
    "bot_equity": 9768.5,
    "btc_equity": 9657.09,
    "bot_drawdown_pct": -6.86,
    "btc_drawdown_pct": -10.76
   },
   {
    "date": "2026-04-12",
    "bot_equity": 9753.71,
    "btc_equity": 9622.8,
    "bot_drawdown_pct": -7.0,
    "btc_drawdown_pct": -11.08
   },
   {
    "date": "2026-04-13",
    "bot_equity": 9790.08,
    "btc_equity": 9941.56,
    "bot_drawdown_pct": -6.66,
    "btc_drawdown_pct": -8.14
   },
   {
    "date": "2026-04-14",
    "bot_equity": 9836.71,
    "btc_equity": 9675.65,
    "bot_drawdown_pct": -6.21,
    "btc_drawdown_pct": -10.59
   },
   {
    "date": "2026-04-15",
    "bot_equity": 10066.6,
    "btc_equity": 9816.1,
    "bot_drawdown_pct": -4.02,
    "btc_drawdown_pct": -9.29
   },
   {
    "date": "2026-04-16",
    "bot_equity": 10167.94,
    "btc_equity": 9821.69,
    "bot_drawdown_pct": -3.05,
    "btc_drawdown_pct": -9.24
   },
   {
    "date": "2026-04-17",
    "bot_equity": 10096.69,
    "btc_equity": 9808.9,
    "bot_drawdown_pct": -3.73,
    "btc_drawdown_pct": -9.36
   },
   {
    "date": "2026-04-18",
    "bot_equity": 10291.0,
    "btc_equity": 9941.69,
    "bot_drawdown_pct": -1.88,
    "btc_drawdown_pct": -8.13
   },
   {
    "date": "2026-04-19",
    "bot_equity": 10090.07,
    "btc_equity": 9991.9,
    "bot_drawdown_pct": -3.8,
    "btc_drawdown_pct": -7.67
   },
   {
    "date": "2026-04-20",
    "bot_equity": 10289.78,
    "btc_equity": 10066.88,
    "bot_drawdown_pct": -1.89,
    "btc_drawdown_pct": -6.98
   },
   {
    "date": "2026-04-21",
    "bot_equity": 10574.2,
    "btc_equity": 10142.09,
    "bot_drawdown_pct": 0.0,
    "btc_drawdown_pct": -6.28
   },
   {
    "date": "2026-04-22",
    "bot_equity": 10774.5,
    "btc_equity": 10675.97,
    "bot_drawdown_pct": 0.0,
    "btc_drawdown_pct": -1.35
   },
   {
    "date": "2026-04-23",
    "bot_equity": 10911.68,
    "btc_equity": 10589.56,
    "bot_drawdown_pct": 0.0,
    "btc_drawdown_pct": -2.15
   },
   {
    "date": "2026-04-24",
    "bot_equity": 11037.58,
    "btc_equity": 10882.16,
    "bot_drawdown_pct": 0.0,
    "btc_drawdown_pct": 0.0
   },
   {
    "date": "2026-04-25",
    "bot_equity": 11115.74,
    "btc_equity": 11064.18,
    "bot_drawdown_pct": 0.0,
    "btc_drawdown_pct": 0.0
   },
   {
    "date": "2026-04-26",
    "bot_equity": 10948.6,
    "btc_equity": 10963.04,
    "bot_drawdown_pct": -1.5,
    "btc_drawdown_pct": -0.91
   },
   {
    "date": "2026-04-27",
    "bot_equity": 10751.4,
    "btc_equity": 11201.86,
    "bot_drawdown_pct": -3.28,
    "btc_drawdown_pct": 0.0
   },
   {
    "date": "2026-04-28",
    "bot_equity": 10810.77,
    "btc_equity": 10945.85,
    "bot_drawdown_pct": -2.74,
    "btc_drawdown_pct": -2.29
   },
   {
    "date": "2026-04-29",
    "bot_equity": 10973.0,
    "btc_equity": 11292.09,
    "bot_drawdown_pct": -1.28,
    "btc_drawdown_pct": 0.0
   },
   {
    "date": "2026-04-30",
    "bot_equity": 10774.21,
    "btc_equity": 11048.69,
    "bot_drawdown_pct": -3.07,
    "btc_drawdown_pct": -2.16
   },
   {
    "date": "2026-05-01",
    "bot_equity": 10622.71,
    "btc_equity": 10905.87,
    "bot_drawdown_pct": -4.44,
    "btc_drawdown_pct": -3.42
   },
   {
    "date": "2026-05-02",
    "bot_equity": 10794.84,
    "btc_equity": 11004.27,
    "bot_drawdown_pct": -2.89,
    "btc_drawdown_pct": -2.55
   },
   {
    "date": "2026-05-03",
    "bot_equity": 11029.13,
    "btc_equity": 11254.9,
    "bot_drawdown_pct": -0.78,
    "btc_drawdown_pct": -0.33
   },
   {
    "date": "2026-05-04",
    "bot_equity": 11373.82,
    "btc_equity": 11534.05,
    "bot_drawdown_pct": 0.0,
    "btc_drawdown_pct": 0.0
   },
   {
    "date": "2026-05-05",
    "bot_equity": 11663.78,
    "btc_equity": 11815.73,
    "bot_drawdown_pct": 0.0,
    "btc_drawdown_pct": 0.0
   },
   {
    "date": "2026-05-06",
    "bot_equity": 11538.35,
    "btc_equity": 11753.2,
    "bot_drawdown_pct": -1.08,
    "btc_drawdown_pct": -0.53
   },
   {
    "date": "2026-05-07",
    "bot_equity": 11279.96,
    "btc_equity": 11453.35,
    "bot_drawdown_pct": -3.29,
    "btc_drawdown_pct": -3.07
   },
   {
    "date": "2026-05-08",
    "bot_equity": 11423.43,
    "btc_equity": 11626.81,
    "bot_drawdown_pct": -2.06,
    "btc_drawdown_pct": -1.6
   },
   {
    "date": "2026-05-09",
    "bot_equity": 11395.17,
    "btc_equity": 11725.04,
    "bot_drawdown_pct": -2.3,
    "btc_drawdown_pct": -0.77
   },
   {
    "date": "2026-05-10",
    "bot_equity": 11412.21,
    "btc_equity": 11427.01,
    "bot_drawdown_pct": -2.16,
    "btc_drawdown_pct": -3.29
   },
   {
    "date": "2026-05-11",
    "bot_equity": 11693.28,
    "btc_equity": 11730.77,
    "bot_drawdown_pct": 0.0,
    "btc_drawdown_pct": -0.72
   },
   {
    "date": "2026-05-12",
    "bot_equity": 12011.86,
    "btc_equity": 11797.35,
    "bot_drawdown_pct": 0.0,
    "btc_drawdown_pct": -0.16
   },
   {
    "date": "2026-05-13",
    "bot_equity": 11717.79,
    "btc_equity": 11495.82,
    "bot_drawdown_pct": -2.45,
    "btc_drawdown_pct": -2.71
   },
   {
    "date": "2026-05-14",
    "bot_equity": 11815.56,
    "btc_equity": 11636.23,
    "bot_drawdown_pct": -1.63,
    "btc_drawdown_pct": -1.52
   },
   {
    "date": "2026-05-15",
    "bot_equity": 11523.13,
    "btc_equity": 11223.4,
    "bot_drawdown_pct": -4.07,
    "btc_drawdown_pct": -5.01
   },
   {
    "date": "2026-05-16",
    "bot_equity": 11295.91,
    "btc_equity": 10960.86,
    "bot_drawdown_pct": -5.96,
    "btc_drawdown_pct": -7.24
   },
   {
    "date": "2026-05-17",
    "bot_equity": 11543.17,
    "btc_equity": 11083.19,
    "bot_drawdown_pct": -3.9,
    "btc_drawdown_pct": -6.2
   },
   {
    "date": "2026-05-18",
    "bot_equity": 11235.65,
    "btc_equity": 10620.44,
    "bot_drawdown_pct": -6.46,
    "btc_drawdown_pct": -10.12
   },
   {
    "date": "2026-05-19",
    "bot_equity": 11002.18,
    "btc_equity": 10634.42,
    "bot_drawdown_pct": -8.41,
    "btc_drawdown_pct": -10.0
   },
   {
    "date": "2026-05-20",
    "bot_equity": 10935.47,
    "btc_equity": 10249.64,
    "bot_drawdown_pct": -8.96,
    "btc_drawdown_pct": -13.25
   },
   {
    "date": "2026-05-21",
    "bot_equity": 10808.47,
    "btc_equity": 10456.72,
    "bot_drawdown_pct": -10.02,
    "btc_drawdown_pct": -11.5
   },
   {
    "date": "2026-05-22",
    "bot_equity": 10711.59,
    "btc_equity": 10254.52,
    "bot_drawdown_pct": -10.82,
    "btc_drawdown_pct": -13.21
   },
   {
    "date": "2026-05-23",
    "bot_equity": 10648.57,
    "btc_equity": 10308.17,
    "bot_drawdown_pct": -11.35,
    "btc_drawdown_pct": -12.76
   },
   {
    "date": "2026-05-24",
    "bot_equity": 10516.08,
    "btc_equity": 9893.08,
    "bot_drawdown_pct": -12.45,
    "btc_drawdown_pct": -16.27
   },
   {
    "date": "2026-05-25",
    "bot_equity": 10748.37,
    "btc_equity": 9804.12,
    "bot_drawdown_pct": -10.52,
    "btc_drawdown_pct": -17.02
   },
   {
    "date": "2026-05-26",
    "bot_equity": 10800.49,
    "btc_equity": 10057.81,
    "bot_drawdown_pct": -10.08,
    "btc_drawdown_pct": -14.88
   },
   {
    "date": "2026-05-27",
    "bot_equity": 10799.86,
    "btc_equity": 10185.01,
    "bot_drawdown_pct": -10.09,
    "btc_drawdown_pct": -13.8
   },
   {
    "date": "2026-05-28",
    "bot_equity": 10743.71,
    "btc_equity": 9682.45,
    "bot_drawdown_pct": -10.56,
    "btc_drawdown_pct": -18.05
   },
   {
    "date": "2026-05-29",
    "bot_equity": 10955.09,
    "btc_equity": 9927.02,
    "bot_drawdown_pct": -8.8,
    "btc_drawdown_pct": -15.98
   },
   {
    "date": "2026-05-30",
    "bot_equity": 10886.51,
    "btc_equity": 10169.13,
    "bot_drawdown_pct": -9.37,
    "btc_drawdown_pct": -13.94
   },
   {
    "date": "2026-05-31",
    "bot_equity": 10810.05,
    "btc_equity": 10068.88,
    "bot_drawdown_pct": -10.01,
    "btc_drawdown_pct": -14.78
   },
   {
    "date": "2026-06-01",
    "bot_equity": 10642.41,
    "btc_equity": 10457.17,
    "bot_drawdown_pct": -11.4,
    "btc_drawdown_pct": -11.5
   },
   {
    "date": "2026-06-02",
    "bot_equity": 10843.37,
    "btc_equity": 10161.27,
    "bot_drawdown_pct": -9.73,
    "btc_drawdown_pct": -14.0
   },
   {
    "date": "2026-06-03",
    "bot_equity": 10721.36,
    "btc_equity": 10140.89,
    "bot_drawdown_pct": -10.74,
    "btc_drawdown_pct": -14.17
   },
   {
    "date": "2026-06-04",
    "bot_equity": 10899.7,
    "btc_equity": 10448.89,
    "bot_drawdown_pct": -9.26,
    "btc_drawdown_pct": -11.57
   },
   {
    "date": "2026-06-05",
    "bot_equity": 11109.71,
    "btc_equity": 10821.69,
    "bot_drawdown_pct": -7.51,
    "btc_drawdown_pct": -8.41
   },
   {
    "date": "2026-06-06",
    "bot_equity": 11141.88,
    "btc_equity": 11198.97,
    "bot_drawdown_pct": -7.24,
    "btc_drawdown_pct": -5.22
   },
   {
    "date": "2026-06-07",
    "bot_equity": 10990.32,
    "btc_equity": 10871.47,
    "bot_drawdown_pct": -8.5,
    "btc_drawdown_pct": -7.99
   },
   {
    "date": "2026-06-08",
    "bot_equity": 10875.58,
    "btc_equity": 10352.16,
    "bot_drawdown_pct": -9.46,
    "btc_drawdown_pct": -12.39
   },
   {
    "date": "2026-06-09",
    "bot_equity": 11071.43,
    "btc_equity": 10464.65,
    "bot_drawdown_pct": -7.83,
    "btc_drawdown_pct": -11.43
   },
   {
    "date": "2026-06-10",
    "bot_equity": 10758.97,
    "btc_equity": 10063.3,
    "bot_drawdown_pct": -10.43,
    "btc_drawdown_pct": -14.83
   },
   {
    "date": "2026-06-11",
    "bot_equity": 10775.06,
    "btc_equity": 10030.61,
    "bot_drawdown_pct": -10.3,
    "btc_drawdown_pct": -15.11
   },
   {
    "date": "2026-06-12",
    "bot_equity": 10918.09,
    "btc_equity": 9686.55,
    "bot_drawdown_pct": -9.11,
    "btc_drawdown_pct": -18.02
   },
   {
    "date": "2026-06-13",
    "bot_equity": 11004.04,
    "btc_equity": 9967.06,
    "bot_drawdown_pct": -8.39,
    "btc_drawdown_pct": -15.65
   },
   {
    "date": "2026-06-14",
    "bot_equity": 11352.39,
    "btc_equity": 10186.29,
    "bot_drawdown_pct": -5.49,
    "btc_drawdown_pct": -13.79
   },
   {
    "date": "2026-06-15",
    "bot_equity": 11263.68,
    "btc_equity": 10342.37,
    "bot_drawdown_pct": -6.23,
    "btc_drawdown_pct": -12.47
   },
   {
    "date": "2026-06-16",
    "bot_equity": 11275.98,
    "btc_equity": 10350.26,
    "bot_drawdown_pct": -6.13,
    "btc_drawdown_pct": -12.4
   },
   {
    "date": "2026-06-17",
    "bot_equity": 11464.77,
    "btc_equity": 10366.16,
    "bot_drawdown_pct": -4.55,
    "btc_drawdown_pct": -12.27
   },
   {
    "date": "2026-06-18",
    "bot_equity": 11420.47,
    "btc_equity": 10285.98,
    "bot_drawdown_pct": -4.92,
    "btc_drawdown_pct": -12.95
   },
   {
    "date": "2026-06-19",
    "bot_equity": 11069.43,
    "btc_equity": 10395.53,
    "bot_drawdown_pct": -7.85,
    "btc_drawdown_pct": -12.02
   },
   {
    "date": "2026-06-20",
    "bot_equity": 10935.25,
    "btc_equity": 10468.66,
    "bot_drawdown_pct": -8.96,
    "btc_drawdown_pct": -11.4
   },
   {
    "date": "2026-06-21",
    "bot_equity": 10926.04,
    "btc_equity": 10601.62,
    "bot_drawdown_pct": -9.04,
    "btc_drawdown_pct": -10.28
   },
   {
    "date": "2026-06-22",
    "bot_equity": 11070.38,
    "btc_equity": 10482.06,
    "bot_drawdown_pct": -7.84,
    "btc_drawdown_pct": -11.29
   },
   {
    "date": "2026-06-23",
    "bot_equity": 11312.35,
    "btc_equity": 11022.55,
    "bot_drawdown_pct": -5.82,
    "btc_drawdown_pct": -6.71
   },
   {
    "date": "2026-06-24",
    "bot_equity": 11254.82,
    "btc_equity": 11109.86,
    "bot_drawdown_pct": -6.3,
    "btc_drawdown_pct": -5.97
   },
   {
    "date": "2026-06-25",
    "bot_equity": 11482.71,
    "btc_equity": 11531.45,
    "bot_drawdown_pct": -4.41,
    "btc_drawdown_pct": -2.41
   },
   {
    "date": "2026-06-26",
    "bot_equity": 11397.33,
    "btc_equity": 11949.23,
    "bot_drawdown_pct": -5.12,
    "btc_drawdown_pct": 0.0
   },
   {
    "date": "2026-06-27",
    "bot_equity": 11552.67,
    "btc_equity": 11669.19,
    "bot_drawdown_pct": -3.82,
    "btc_drawdown_pct": -2.34
   },
   {
    "date": "2026-06-28",
    "bot_equity": 11393.19,
    "btc_equity": 11141.24,
    "bot_drawdown_pct": -5.15,
    "btc_drawdown_pct": -6.76
   },
   {
    "date": "2026-06-29",
    "bot_equity": 11618.63,
    "btc_equity": 11522.76,
    "bot_drawdown_pct": -3.27,
    "btc_drawdown_pct": -3.57
   },
   {
    "date": "2026-06-30",
    "bot_equity": 11480.1,
    "btc_equity": 11405.65,
    "bot_drawdown_pct": -4.43,
    "btc_drawdown_pct": -4.55
   },
   {
    "date": "2026-07-01",
    "bot_equity": 11516.8,
    "btc_equity": 11434.31,
    "bot_drawdown_pct": -4.12,
    "btc_drawdown_pct": -4.31
   },
   {
    "date": "2026-07-02",
    "bot_equity": 11654.93,
    "btc_equity": 11357.73,
    "bot_drawdown_pct": -2.97,
    "btc_drawdown_pct": -4.95
   },
   {
    "date": "2026-07-03",
    "bot_equity": 11445.9,
    "btc_equity": 11401.22,
    "bot_drawdown_pct": -4.71,
    "btc_drawdown_pct": -4.59
   },
   {
    "date": "2026-07-04",
    "bot_equity": 11392.95,
    "btc_equity": 11038.46,
    "bot_drawdown_pct": -5.15,
    "btc_drawdown_pct": -7.62
   },
   {
    "date": "2026-07-05",
    "bot_equity": 11247.81,
    "btc_equity": 11011.01,
    "bot_drawdown_pct": -6.36,
    "btc_drawdown_pct": -7.85
   },
   {
    "date": "2026-07-06",
    "bot_equity": 11266.14,
    "btc_equity": 10876.43,
    "bot_drawdown_pct": -6.21,
    "btc_drawdown_pct": -8.98
   },
   {
    "date": "2026-07-07",
    "bot_equity": 11253.1,
    "btc_equity": 10875.23,
    "bot_drawdown_pct": -6.32,
    "btc_drawdown_pct": -8.99
   },
   {
    "date": "2026-07-08",
    "bot_equity": 11305.37,
    "btc_equity": 10192.81,
    "bot_drawdown_pct": -5.88,
    "btc_drawdown_pct": -14.7
   },
   {
    "date": "2026-07-09",
    "bot_equity": 11279.52,
    "btc_equity": 10421.77,
    "bot_drawdown_pct": -6.1,
    "btc_drawdown_pct": -12.78
   },
   {
    "date": "2026-07-10",
    "bot_equity": 11098.49,
    "btc_equity": 10518.26,
    "bot_drawdown_pct": -7.6,
    "btc_drawdown_pct": -11.98
   },
   {
    "date": "2026-07-11",
    "bot_equity": 11119.04,
    "btc_equity": 10030.99,
    "bot_drawdown_pct": -7.43,
    "btc_drawdown_pct": -16.05
   },
   {
    "date": "2026-07-12",
    "bot_equity": 11108.6,
    "btc_equity": 9835.16,
    "bot_drawdown_pct": -7.52,
    "btc_drawdown_pct": -17.69
   },
   {
    "date": "2026-07-13",
    "bot_equity": 11037.09,
    "btc_equity": 9846.37,
    "bot_drawdown_pct": -8.12,
    "btc_drawdown_pct": -17.6
   },
   {
    "date": "2026-07-14",
    "bot_equity": 10922.44,
    "btc_equity": 10016.49,
    "bot_drawdown_pct": -9.07,
    "btc_drawdown_pct": -16.17
   },
   {
    "date": "2026-07-15",
    "bot_equity": 10877.22,
    "btc_equity": 10019.58,
    "bot_drawdown_pct": -9.45,
    "btc_drawdown_pct": -16.15
   },
   {
    "date": "2026-07-16",
    "bot_equity": 11161.24,
    "btc_equity": 10396.87,
    "bot_drawdown_pct": -7.08,
    "btc_drawdown_pct": -12.99
   },
   {
    "date": "2026-07-17",
    "bot_equity": 11349.25,
    "btc_equity": 10406.24,
    "bot_drawdown_pct": -5.52,
    "btc_drawdown_pct": -12.91
   },
   {
    "date": "2026-07-18",
    "bot_equity": 11345.92,
    "btc_equity": 10128.34,
    "bot_drawdown_pct": -5.54,
    "btc_drawdown_pct": -15.24
   },
   {
    "date": "2026-07-19",
    "bot_equity": 11449.24,
    "btc_equity": 9946.41,
    "bot_drawdown_pct": -4.68,
    "btc_drawdown_pct": -16.76
   },
   {
    "date": "2026-07-20",
    "bot_equity": 11445.43,
    "btc_equity": 10149.09,
    "bot_drawdown_pct": -4.72,
    "btc_drawdown_pct": -15.06
   },
   {
    "date": "2026-07-21",
    "bot_equity": 11551.78,
    "btc_equity": 9984.08,
    "bot_drawdown_pct": -3.83,
    "btc_drawdown_pct": -16.45
   },
   {
    "date": "2026-07-22",
    "bot_equity": 11815.92,
    "btc_equity": 10213.77,
    "bot_drawdown_pct": -1.63,
    "btc_drawdown_pct": -14.52
   },
   {
    "date": "2026-07-23",
    "bot_equity": 11771.77,
    "btc_equity": 10498.23,
    "bot_drawdown_pct": -2.0,
    "btc_drawdown_pct": -12.14
   },
   {
    "date": "2026-07-24",
    "bot_equity": 11726.05,
    "btc_equity": 10668.19,
    "bot_drawdown_pct": -2.38,
    "btc_drawdown_pct": -10.72
   },
   {
    "date": "2026-07-25",
    "bot_equity": 11798.45,
    "btc_equity": 10964.38,
    "bot_drawdown_pct": -1.78,
    "btc_drawdown_pct": -8.24
   },
   {
    "date": "2026-07-26",
    "bot_equity": 11807.64,
    "btc_equity": 10916.2,
    "bot_drawdown_pct": -1.7,
    "btc_drawdown_pct": -8.65
   },
   {
    "date": "2026-07-27",
    "bot_equity": 12054.62,
    "btc_equity": 10916.64,
    "bot_drawdown_pct": 0.0,
    "btc_drawdown_pct": -8.64
   },
   {
    "date": "2026-07-28",
    "bot_equity": 12198.16,
    "btc_equity": 10745.51,
    "bot_drawdown_pct": 0.0,
    "btc_drawdown_pct": -10.07
   },
   {
    "date": "2026-07-29",
    "bot_equity": 11878.81,
    "btc_equity": 10571.7,
    "bot_drawdown_pct": -2.62,
    "btc_drawdown_pct": -11.53
   },
   {
    "date": "2026-07-30",
    "bot_equity": 11952.56,
    "btc_equity": 10128.12,
    "bot_drawdown_pct": -2.01,
    "btc_drawdown_pct": -15.24
   },
   {
    "date": "2026-07-31",
    "bot_equity": 12192.87,
    "btc_equity": 9979.25,
    "bot_drawdown_pct": -0.04,
    "btc_drawdown_pct": -16.49
   },
   {
    "date": "2026-08-01",
    "bot_equity": 12075.33,
    "btc_equity": 9693.64,
    "bot_drawdown_pct": -1.01,
    "btc_drawdown_pct": -18.88
   },
   {
    "date": "2026-08-02",
    "bot_equity": 11938.97,
    "btc_equity": 9322.88,
    "bot_drawdown_pct": -2.12,
    "btc_drawdown_pct": -21.98
   },
   {
    "date": "2026-08-03",
    "bot_equity": 12021.13,
    "btc_equity": 9362.57,
    "bot_drawdown_pct": -1.45,
    "btc_drawdown_pct": -21.65
   },
   {
    "date": "2026-08-04",
    "bot_equity": 12145.15,
    "btc_equity": 9480.29,
    "bot_drawdown_pct": -0.43,
    "btc_drawdown_pct": -20.66
   },
   {
    "date": "2026-08-05",
    "bot_equity": 12074.86,
    "btc_equity": 9395.66,
    "bot_drawdown_pct": -1.01,
    "btc_drawdown_pct": -21.37
   },
   {
    "date": "2026-08-06",
    "bot_equity": 12283.96,
    "btc_equity": 9745.63,
    "bot_drawdown_pct": 0.0,
    "btc_drawdown_pct": -18.44
   },
   {
    "date": "2026-08-07",
    "bot_equity": 12493.49,
    "btc_equity": 9996.12,
    "bot_drawdown_pct": 0.0,
    "btc_drawdown_pct": -16.35
   },
   {
    "date": "2026-08-08",
    "bot_equity": 12553.55,
    "btc_equity": 10281.16,
    "bot_drawdown_pct": 0.0,
    "btc_drawdown_pct": -13.96
   },
   {
    "date": "2026-08-09",
    "bot_equity": 12661.66,
    "btc_equity": 10116.64,
    "bot_drawdown_pct": 0.0,
    "btc_drawdown_pct": -15.34
   },
   {
    "date": "2026-08-10",
    "bot_equity": 12594.5,
    "btc_equity": 9712.06,
    "bot_drawdown_pct": -0.53,
    "btc_drawdown_pct": -18.72
   },
   {
    "date": "2026-08-11",
    "bot_equity": 12692.08,
    "btc_equity": 9861.29,
    "bot_drawdown_pct": 0.0,
    "btc_drawdown_pct": -17.47
   },
   {
    "date": "2026-08-12",
    "bot_equity": 13122.38,
    "btc_equity": 9946.31,
    "bot_drawdown_pct": 0.0,
    "btc_drawdown_pct": -16.76
   },
   {
    "date": "2026-08-13",
    "bot_equity": 13254.3,
    "btc_equity": 10144.28,
    "bot_drawdown_pct": 0.0,
    "btc_drawdown_pct": -15.11
   },
   {
    "date": "2026-08-14",
    "bot_equity": 13453.51,
    "btc_equity": 10261.45,
    "bot_drawdown_pct": 0.0,
    "btc_drawdown_pct": -14.12
   },
   {
    "date": "2026-08-15",
    "bot_equity": 13667.63,
    "btc_equity": 10613.7,
    "bot_drawdown_pct": 0.0,
    "btc_drawdown_pct": -11.18
   },
   {
    "date": "2026-08-16",
    "bot_equity": 13498.68,
    "btc_equity": 10534.31,
    "bot_drawdown_pct": -1.24,
    "btc_drawdown_pct": -11.84
   },
   {
    "date": "2026-08-17",
    "bot_equity": 13366.5,
    "btc_equity": 10727.36,
    "bot_drawdown_pct": -2.2,
    "btc_drawdown_pct": -10.23
   },
   {
    "date": "2026-08-18",
    "bot_equity": 13643.39,
    "btc_equity": 10471.27,
    "bot_drawdown_pct": -0.18,
    "btc_drawdown_pct": -12.37
   },
   {
    "date": "2026-08-19",
    "bot_equity": 13133.94,
    "btc_equity": 9821.58,
    "bot_drawdown_pct": -3.9,
    "btc_drawdown_pct": -17.81
   },
   {
    "date": "2026-08-20",
    "bot_equity": 12957.24,
    "btc_equity": 9706.71,
    "bot_drawdown_pct": -5.2,
    "btc_drawdown_pct": -18.77
   },
   {
    "date": "2026-08-21",
    "bot_equity": 12952.61,
    "btc_equity": 10102.43,
    "bot_drawdown_pct": -5.23,
    "btc_drawdown_pct": -15.46
   },
   {
    "date": "2026-08-22",
    "bot_equity": 12733.17,
    "btc_equity": 9648.29,
    "bot_drawdown_pct": -6.84,
    "btc_drawdown_pct": -19.26
   },
   {
    "date": "2026-08-23",
    "bot_equity": 12684.67,
    "btc_equity": 9916.11,
    "bot_drawdown_pct": -7.19,
    "btc_drawdown_pct": -17.01
   },
   {
    "date": "2026-08-24",
    "bot_equity": 12737.59,
    "btc_equity": 9737.14,
    "bot_drawdown_pct": -6.8,
    "btc_drawdown_pct": -18.51
   },
   {
    "date": "2026-08-25",
    "bot_equity": 12901.4,
    "btc_equity": 9634.94,
    "bot_drawdown_pct": -5.61,
    "btc_drawdown_pct": -19.37
   },
   {
    "date": "2026-08-26",
    "bot_equity": 12778.27,
    "btc_equity": 9649.2,
    "bot_drawdown_pct": -6.51,
    "btc_drawdown_pct": -19.25
   },
   {
    "date": "2026-08-27",
    "bot_equity": 12795.5,
    "btc_equity": 9707.29,
    "bot_drawdown_pct": -6.38,
    "btc_drawdown_pct": -18.76
   },
   {
    "date": "2026-08-28",
    "bot_equity": 12571.13,
    "btc_equity": 9454.87,
    "bot_drawdown_pct": -8.02,
    "btc_drawdown_pct": -20.87
   },
   {
    "date": "2026-08-29",
    "bot_equity": 12636.57,
    "btc_equity": 9489.94,
    "bot_drawdown_pct": -7.54,
    "btc_drawdown_pct": -20.58
   },
   {
    "date": "2026-08-30",
    "bot_equity": 13074.24,
    "btc_equity": 9606.49,
    "bot_drawdown_pct": -4.34,
    "btc_drawdown_pct": -19.61
   },
   {
    "date": "2026-08-31",
    "bot_equity": 13362.67,
    "btc_equity": 9825.93,
    "bot_drawdown_pct": -2.23,
    "btc_drawdown_pct": -17.77
   },
   {
    "date": "2026-09-01",
    "bot_equity": 13079.65,
    "btc_equity": 9628.71,
    "bot_drawdown_pct": -4.3,
    "btc_drawdown_pct": -19.42
   },
   {
    "date": "2026-09-02",
    "bot_equity": 13151.95,
    "btc_equity": 10034.93,
    "bot_drawdown_pct": -3.77,
    "btc_drawdown_pct": -16.02
   },
   {
    "date": "2026-09-03",
    "bot_equity": 13432.16,
    "btc_equity": 10554.71,
    "bot_drawdown_pct": -1.72,
    "btc_drawdown_pct": -11.67
   },
   {
    "date": "2026-09-04",
    "bot_equity": 13698.16,
    "btc_equity": 11246.1,
    "bot_drawdown_pct": 0.0,
    "btc_drawdown_pct": -5.88
   },
   {
    "date": "2026-09-05",
    "bot_equity": 13986.16,
    "btc_equity": 10842.36,
    "bot_drawdown_pct": 0.0,
    "btc_drawdown_pct": -9.26
   },
   {
    "date": "2026-09-06",
    "bot_equity": 14119.88,
    "btc_equity": 10896.22,
    "bot_drawdown_pct": 0.0,
    "btc_drawdown_pct": -8.81
   },
   {
    "date": "2026-09-07",
    "bot_equity": 13843.54,
    "btc_equity": 10352.58,
    "bot_drawdown_pct": -1.96,
    "btc_drawdown_pct": -13.36
   },
   {
    "date": "2026-09-08",
    "bot_equity": 13700.81,
    "btc_equity": 10461.41,
    "bot_drawdown_pct": -2.97,
    "btc_drawdown_pct": -12.45
   },
   {
    "date": "2026-09-09",
    "bot_equity": 13681.71,
    "btc_equity": 10621.35,
    "bot_drawdown_pct": -3.1,
    "btc_drawdown_pct": -11.11
   },
   {
    "date": "2026-09-10",
    "bot_equity": 13412.13,
    "btc_equity": 10294.95,
    "bot_drawdown_pct": -5.01,
    "btc_drawdown_pct": -13.84
   },
   {
    "date": "2026-09-11",
    "bot_equity": 12687.98,
    "btc_equity": 9857.14,
    "bot_drawdown_pct": -10.14,
    "btc_drawdown_pct": -17.51
   },
   {
    "date": "2026-09-12",
    "bot_equity": 12637.46,
    "btc_equity": 9909.93,
    "bot_drawdown_pct": -10.5,
    "btc_drawdown_pct": -17.07
   },
   {
    "date": "2026-09-13",
    "bot_equity": 12892.53,
    "btc_equity": 10080.94,
    "bot_drawdown_pct": -8.69,
    "btc_drawdown_pct": -15.64
   },
   {
    "date": "2026-09-14",
    "bot_equity": 13017.51,
    "btc_equity": 9868.25,
    "bot_drawdown_pct": -7.81,
    "btc_drawdown_pct": -17.42
   },
   {
    "date": "2026-09-15",
    "bot_equity": 12905.51,
    "btc_equity": 9801.55,
    "bot_drawdown_pct": -8.6,
    "btc_drawdown_pct": -17.97
   },
   {
    "date": "2026-09-16",
    "bot_equity": 12799.58,
    "btc_equity": 9135.92,
    "bot_drawdown_pct": -9.35,
    "btc_drawdown_pct": -23.54
   },
   {
    "date": "2026-09-17",
    "bot_equity": 12873.65,
    "btc_equity": 8964.22,
    "bot_drawdown_pct": -8.83,
    "btc_drawdown_pct": -24.98
   },
   {
    "date": "2026-09-18",
    "bot_equity": 13099.57,
    "btc_equity": 9002.47,
    "bot_drawdown_pct": -7.23,
    "btc_drawdown_pct": -24.66
   },
   {
    "date": "2026-09-19",
    "bot_equity": 13409.89,
    "btc_equity": 9042.09,
    "bot_drawdown_pct": -5.03,
    "btc_drawdown_pct": -24.33
   },
   {
    "date": "2026-09-20",
    "bot_equity": 13705.7,
    "btc_equity": 9431.31,
    "bot_drawdown_pct": -2.93,
    "btc_drawdown_pct": -21.07
   },
   {
    "date": "2026-09-21",
    "bot_equity": 13488.14,
    "btc_equity": 9143.52,
    "bot_drawdown_pct": -4.47,
    "btc_drawdown_pct": -23.48
   },
   {
    "date": "2026-09-22",
    "bot_equity": 13412.01,
    "btc_equity": 8590.27,
    "bot_drawdown_pct": -5.01,
    "btc_drawdown_pct": -28.11
   },
   {
    "date": "2026-09-23",
    "bot_equity": 13276.76,
    "btc_equity": 8697.73,
    "bot_drawdown_pct": -5.97,
    "btc_drawdown_pct": -27.21
   },
   {
    "date": "2026-09-24",
    "bot_equity": 13319.81,
    "btc_equity": 8561.43,
    "bot_drawdown_pct": -5.67,
    "btc_drawdown_pct": -28.35
   },
   {
    "date": "2026-09-25",
    "bot_equity": 13199.99,
    "btc_equity": 8630.23,
    "bot_drawdown_pct": -6.51,
    "btc_drawdown_pct": -27.78
   },
   {
    "date": "2026-09-26",
    "bot_equity": 13314.48,
    "btc_equity": 8800.27,
    "bot_drawdown_pct": -5.7,
    "btc_drawdown_pct": -26.35
   },
   {
    "date": "2026-09-27",
    "bot_equity": 13246.84,
    "btc_equity": 8945.61,
    "bot_drawdown_pct": -6.18,
    "btc_drawdown_pct": -25.14
   },
   {
    "date": "2026-09-28",
    "bot_equity": 13439.65,
    "btc_equity": 9296.56,
    "bot_drawdown_pct": -4.82,
    "btc_drawdown_pct": -22.2
   },
   {
    "date": "2026-09-29",
    "bot_equity": 13550.09,
    "btc_equity": 9638.84,
    "bot_drawdown_pct": -4.04,
    "btc_drawdown_pct": -19.34
   },
   {
    "date": "2026-09-30",
    "bot_equity": 13185.04,
    "btc_equity": 9208.51,
    "bot_drawdown_pct": -6.62,
    "btc_drawdown_pct": -22.94
   },
   {
    "date": "2026-10-01",
    "bot_equity": 13086.48,
    "btc_equity": 9195.62,
    "bot_drawdown_pct": -7.32,
    "btc_drawdown_pct": -23.04
   },
   {
    "date": "2026-10-02",
    "bot_equity": 13366.68,
    "btc_equity": 9695.1,
    "bot_drawdown_pct": -5.33,
    "btc_drawdown_pct": -18.86
   },
   {
    "date": "2026-10-03",
    "bot_equity": 13080.98,
    "btc_equity": 9591.44,
    "bot_drawdown_pct": -7.36,
    "btc_drawdown_pct": -19.73
   },
   {
    "date": "2026-10-04",
    "bot_equity": 13567.73,
    "btc_equity": 9844.75,
    "bot_drawdown_pct": -3.91,
    "btc_drawdown_pct": -17.61
   },
   {
    "date": "2026-10-05",
    "bot_equity": 13351.19,
    "btc_equity": 9832.85,
    "bot_drawdown_pct": -5.44,
    "btc_drawdown_pct": -17.71
   },
   {
    "date": "2026-10-06",
    "bot_equity": 12947.6,
    "btc_equity": 9724.25,
    "bot_drawdown_pct": -8.3,
    "btc_drawdown_pct": -18.62
   },
   {
    "date": "2026-10-07",
    "bot_equity": 13291.97,
    "btc_equity": 10142.75,
    "bot_drawdown_pct": -5.86,
    "btc_drawdown_pct": -15.12
   },
   {
    "date": "2026-10-08",
    "bot_equity": 13186.58,
    "btc_equity": 10431.08,
    "bot_drawdown_pct": -6.61,
    "btc_drawdown_pct": -12.7
   },
   {
    "date": "2026-10-09",
    "bot_equity": 13054.29,
    "btc_equity": 10365.59,
    "bot_drawdown_pct": -7.55,
    "btc_drawdown_pct": -13.25
   },
   {
    "date": "2026-10-10",
    "bot_equity": 13019.22,
    "btc_equity": 10622.57,
    "bot_drawdown_pct": -7.8,
    "btc_drawdown_pct": -11.1
   }
  ],
  "monthly_returns": [
   {
    "month": "2026-03",
    "bot_pct": -1.7,
    "btc_pct": -5.6
   },
   {
    "month": "2026-04",
    "bot_pct": 9.6,
    "btc_pct": 17.1
   },
   {
    "month": "2026-05",
    "bot_pct": 0.3,
    "btc_pct": -8.9
   },
   {
    "month": "2026-06",
    "bot_pct": 6.2,
    "btc_pct": 13.3
   },
   {
    "month": "2026-07",
    "bot_pct": 6.2,
    "btc_pct": -12.5
   },
   {
    "month": "2026-08",
    "bot_pct": 9.6,
    "btc_pct": -1.5
   },
   {
    "month": "2026-09",
    "bot_pct": -1.3,
    "btc_pct": -6.3
   },
   {
    "month": "2026-10",
    "bot_pct": -1.3,
    "btc_pct": 15.4
   }
  ],
  "recent_fills_public": [
   {
    "signal_received_utc": "2026-10-09 07:22:24",
    "filled_utc": "2026-10-09 07:23:00",
    "symbol": "ETH/USDT",
    "target_weight_before": 0.2,
    "target_weight_after": 0.15,
    "side": "sell",
    "quantity": 0.18581,
    "reference_open": 3514.63,
    "fill_price": 3512.87,
    "slippage_bps": 5,
    "fee_usdt": 0.65
   },
   {
    "signal_received_utc": "2026-10-08 18:48:58",
    "filled_utc": "2026-10-08 18:49:00",
    "symbol": "BTC/USDT",
    "target_weight_before": 0.55,
    "target_weight_after": 0.45,
    "side": "sell",
    "quantity": 0.0133,
    "reference_open": 99213.37,
    "fill_price": 99163.76,
    "slippage_bps": 5,
    "fee_usdt": 1.32
   },
   {
    "signal_received_utc": "2026-10-07 10:05:16",
    "filled_utc": "2026-10-07 10:06:00",
    "symbol": "ETH/USDT",
    "target_weight_before": 0.1,
    "target_weight_after": 0.2,
    "side": "buy",
    "quantity": 0.3844,
    "reference_open": 3456.15,
    "fill_price": 3457.88,
    "slippage_bps": 5,
    "fee_usdt": 1.33
   },
   {
    "signal_received_utc": "2026-10-06 13:30:30",
    "filled_utc": "2026-10-06 13:31:00",
    "symbol": "BTC/USDT",
    "target_weight_before": 0.4,
    "target_weight_after": 0.55,
    "side": "buy",
    "quantity": 0.02109,
    "reference_open": 92032.24,
    "fill_price": 92078.26,
    "slippage_bps": 5,
    "fee_usdt": 1.94
   },
   {
    "signal_received_utc": "2026-10-04 21:07:34",
    "filled_utc": "2026-10-04 21:08:00",
    "symbol": "ETH/USDT",
    "target_weight_before": 0.25,
    "target_weight_after": 0.1,
    "side": "sell",
    "quantity": 0.60758,
    "reference_open": 3351.28,
    "fill_price": 3349.61,
    "slippage_bps": 5,
    "fee_usdt": 2.04
   },
   {
    "signal_received_utc": "2026-10-03 09:41:48",
    "filled_utc": "2026-10-03 09:42:00",
    "symbol": "BTC/USDT",
    "target_weight_before": 0.3,
    "target_weight_after": 0.4,
    "side": "buy",
    "quantity": 0.0143,
    "reference_open": 91441.2,
    "fill_price": 91486.92,
    "slippage_bps": 5,
    "fee_usdt": 1.31
   },
   {
    "signal_received_utc": "2026-10-02 16:02:45",
    "filled_utc": "2026-10-02 16:03:00",
    "symbol": "ETH/USDT",
    "target_weight_before": 0.15,
    "target_weight_after": 0.25,
    "side": "buy",
    "quantity": 0.40576,
    "reference_open": 3292.6,
    "fill_price": 3294.25,
    "slippage_bps": 5,
    "fee_usdt": 1.34
   },
   {
    "signal_received_utc": "2026-10-01 08:14:48",
    "filled_utc": "2026-10-01 08:15:00",
    "symbol": "BTC/USDT",
    "target_weight_before": 0.45,
    "target_weight_after": 0.3,
    "side": "sell",
    "quantity": 0.02246,
    "reference_open": 87444.29,
    "fill_price": 87400.56,
    "slippage_bps": 5,
    "fee_usdt": 1.96
   }
  ]
 },
 "signed_in_account": {
  "github_login": "kestrel_q",
  "display_name": "Kestrel Q.",
  "joined": "2026-02-27",
  "bots": [
   {
    "name": "Momentum Ladder",
    "status": "ranked",
    "public_id": "bot_7Hq2",
    "last_signal_utc": "2026-10-10 12:00:41",
    "signals_today": 4,
    "rejected_today": 1
   },
   {
    "name": "Ladder Lab",
    "status": "waiting_for_first_signal",
    "public_id": "bot_Q81m",
    "created": "2026-10-09",
    "last_signal_utc": null,
    "note": "Created but no accepted signal yet: it has no public record until its first accepted signal."
   },
   {
    "name": "Ladder v1",
    "status": "retired",
    "public_id": "bot_2Lw9",
    "retired_on": "2026-02-20"
   }
  ],
  "active_bots_used": 2,
  "secret_display_once_example": "rcpt_sk_live_9f3a1c7e0b2d4a68b51e",
  "secret_masked": "rcpt_sk_live_••••••••••b51e",
  "webhook_url": "https://api.[DOMAIN]/v1/signals",
  "signals_log": [
   {
    "received_utc": "2026-10-10 12:00:41",
    "targets": {
     "BTC/USDT": 0.5
    },
    "status": "accepted"
   },
   {
    "received_utc": "2026-10-10 11:42:07",
    "targets": {
     "ETH/USDT": 0.2
    },
    "status": "accepted"
   },
   {
    "received_utc": "2026-10-10 11:42:05",
    "targets": {
     "ETH/USDT": 0.6
    },
    "status": "rejected",
    "reason": "over_allocated",
    "detail": "Targets would add up to 1.05; the maximum is 1.00."
   },
   {
    "received_utc": "2026-10-10 09:15:00",
    "targets": {
     "BTC/USDT": 0.45
    },
    "status": "accepted"
   }
  ]
 },
 "reject_reasons": {
  "unknown_symbol": "The symbol is not in the trading universe.",
  "over_allocated": "Target weights would add up to more than 1.",
  "invalid_weight": "A weight is outside 0 to 1.",
  "rate_limited": "More than 60 signals in the last hour.",
  "bad_secret": "The bot id or secret is wrong.",
  "duplicate": "Same client_ref as an earlier signal; the earlier one is returned."
 }
};
var M = '\u2212';
var MON = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
function pct(n, d) { d = d == null ? 1 : d; return (n > 0 ? '+' : n < 0 ? M : '') + Math.abs(n).toFixed(d) + '%'; }
function num(n, d) { d = d == null ? 2 : d; return (n < 0 ? M : '') + Math.abs(n).toFixed(d); }
function date(s, short) { var p = s.split('-'); var t = (+p[2]) + ' ' + MON[+p[1] - 1]; return short ? t : t + ' ' + p[0]; }
function month(s) { var p = s.split('-'); return MON[+p[1] - 1] + ' ' + p[0]; }
var S = D.bot_detail.equity_daily;
/* BTC over a bot's own days, from the shared btc_equity path (reproduces every btc_same_period in the data). */
function btcWindow(from, to) {
  var pts = S.filter(function (p) { return p.date >= from && p.date <= (to || D.today); });
  if (!pts.length || pts[0].date !== from) return null;
  var peak = pts[0].btc_equity, mdd = 0;
  pts.forEach(function (p) { peak = Math.max(peak, p.btc_equity); mdd = Math.min(mdd, p.btc_equity / peak - 1); });
  return { return_pct: +((pts[pts.length - 1].btc_equity / pts[0].btc_equity - 1) * 100).toFixed(1), max_drawdown_pct: +(mdd * 100).toFixed(1) };
}
/* Annualized figures for BTC over Momentum Ladder's 210 days, computed from btc_equity with the methodology's formulas. */
var BTC_ANN = { return_pct: 11.1, volatility_pct: 51.5, sharpe: 0.46, sortino: 0.64, calmar: 0.39, time_in_market_pct: 100 };
var SPARK = {
  'quiet-carry': '0.0,21.6 3.1,25.5 6.2,26.0 9.3,19.0 12.4,18.6 15.5,18.3 18.6,12.0 21.7,9.8 24.8,13.6 27.9,11.4 31.0,9.2 34.1,8.8 37.2,12.8 40.3,11.3 43.4,12.8 46.5,12.2 49.5,17.9 52.6,16.2 55.7,10.0 58.8,14.7 61.9,15.4 65.0,13.4 68.1,9.9 71.2,7.8 74.3,12.0 77.4,11.4 80.5,11.3 83.6,10.4 86.7,4.6 89.8,4.4 92.9,6.5 96.0,2.0',
  'trend-ferry': '0.0,3.7 3.1,5.3 6.2,7.5 9.3,12.2 12.4,15.1 15.5,15.8 18.6,15.5 21.7,15.2 24.8,23.4 27.9,21.4 31.0,22.3 34.1,25.8 37.2,25.7 40.3,26.0 43.4,20.3 46.5,22.0 49.5,22.4 52.6,22.3 55.7,19.6 58.8,17.9 61.9,10.8 65.0,2.0 68.1,8.6 71.2,10.8 74.3,8.1 77.4,10.7 80.5,10.6 83.6,13.3 86.7,10.5 89.8,15.1 92.9,12.5 96.0,10.5',
  'night-shift': '0.0,19.0 3.1,22.8 6.2,20.6 9.3,21.8 12.4,21.4 15.5,18.3 18.6,24.1 21.7,26.0 24.8,21.1 27.9,23.2 31.0,20.6 34.1,20.0 37.2,23.8 40.3,25.5 43.4,18.4 46.5,22.0 49.5,18.8 52.6,16.2 55.7,15.3 58.8,11.1 61.9,8.6 65.0,8.0 68.1,7.2 71.2,10.4 74.3,14.1 77.4,15.4 80.5,12.4 83.6,12.2 86.7,10.7 89.8,3.5 92.9,3.5 96.0,2.0',
  'range-keeper': '0.0,20.0 3.1,19.7 6.2,16.6 9.3,13.4 12.4,18.1 15.5,19.6 18.6,26.0 21.7,24.1 24.8,22.6 27.9,21.8 31.0,18.1 34.1,17.6 37.2,18.9 40.3,22.1 43.4,19.8 46.5,20.3 49.5,17.0 52.6,13.7 55.7,11.1 58.8,10.2 61.9,8.1 65.0,8.9 68.1,11.9 71.2,11.2 74.3,8.3 77.4,11.0 80.5,9.5 83.6,2.0 86.7,4.7 89.8,9.3 92.9,7.7 96.0,2.0',
  'basis-drift': '0.0,13.3 3.1,15.3 6.2,10.6 9.3,10.9 12.4,7.5 15.5,4.1 18.6,2.0 21.7,5.9 24.8,4.2 27.9,12.5 31.0,16.6 34.1,16.3 37.2,13.3 40.3,12.6 43.4,7.5 46.5,16.4 49.5,25.2 52.6,20.6 55.7,14.4 58.8,21.2 61.9,20.8 65.0,19.5 68.1,26.0 71.2,13.8 74.3,11.1 77.4,8.5 80.5,7.0 83.6,6.8 86.7,11.5 89.8,17.4 92.9,22.8 96.0,11.8',
  'volatility-gate': '0.0,26.0 3.1,21.4 6.2,14.7 9.3,11.2 12.4,2.9 15.5,2.0 18.6,7.7 21.7,18.0 24.8,14.2 27.9,10.8 31.0,14.5 34.1,12.1 37.2,9.1 40.3,2.9 43.4,2.6 46.5,4.0 49.5,7.7 52.6,2.2 55.7,3.4 58.8,12.8 61.9,12.2 65.0,11.7 68.1,12.4 71.2,11.1 74.3,8.5 77.4,6.4 80.5,15.0 83.6,17.9 86.7,19.5 89.8,13.0 92.9,9.9 96.0,9.8',
  'slow-hand': '0.0,21.9 3.1,19.5 6.2,23.9 9.3,21.5 12.4,19.2 15.5,19.0 18.6,8.9 21.7,4.9 24.8,3.8 27.9,13.8 31.0,11.2 34.1,7.3 37.2,6.7 40.3,3.4 43.4,4.7 46.5,3.6 49.5,4.8 52.6,2.0 55.7,10.5 58.8,9.1 61.9,5.8 65.0,6.1 68.1,11.2 71.2,5.9 74.3,8.4 77.4,10.9 80.5,24.7 83.6,22.3 86.7,26.0 89.8,17.9 92.9,19.7 96.0,17.6'
};
(function () {
  var v = S.map(function (p) { return p.bot_equity; }); var n = 32, out = [];
  var lo = Math.min.apply(null, v), hi = Math.max.apply(null, v);
  for (var i = 0; i < n; i++) { var k = Math.round(i * (v.length - 1) / (n - 1)); out.push((i * 96 / (n - 1)).toFixed(1) + ',' + (26 - (v[k] - lo) / (hi - lo) * 24).toFixed(1)); }
  SPARK['momentum-ladder'] = out.join(' ');
})();
function spark(slug, w, h) {
  var s = SPARK[slug]; if (!s) return '';
  if (!w) return s;
  return s.split(' ').map(function (p) { var a = p.split(','); return (a[0] * w / 96).toFixed(1) + ',' + (a[1] * h / 28).toFixed(1); }).join(' ');
}
function niceStep(span) { var c = [0.02, 0.05, 0.1, 0.2, 0.25, 0.5]; for (var i = 0; i < c.length; i++) if (span / c[i] <= 6) return c[i]; return 1; }
/* Equity chart geometry. opt: {last: n days or null, log: bool, W, H} */
function equity(opt) {
  var pts = opt.last ? S.slice(-opt.last - 1) : S, n = pts.length, W = opt.W, H = opt.H;
  var b0 = pts[0].bot_equity, c0 = pts[0].btc_equity;
  var bot = pts.map(function (p) { return p.bot_equity / b0 - 1; }), btc = pts.map(function (p) { return p.btc_equity / c0 - 1; });
  var all = bot.concat(btc), lo = Math.min.apply(null, all), hi = Math.max.apply(null, all), st = niceStep(hi - lo);
  lo = Math.floor(lo / st - 1e-9) * st; hi = Math.ceil(hi / st + 1e-9) * st;
  var tf = opt.log ? function (v) { return Math.log(1 + v); } : function (v) { return v; };
  var y = function (v) { return H - (tf(v) - tf(lo)) / (tf(hi) - tf(lo)) * H; }, x = function (i) { return i / (n - 1) * W; };
  var path = function (a) { return a.map(function (v, i) { return (i ? 'L' : 'M') + x(i).toFixed(1) + ' ' + y(v).toFixed(1); }).join(' '); };
  var ticks = []; for (var v = lo; v <= hi + 1e-9; v += st) { var r = Math.round(v * 1000) / 1000; ticks.push({ y: +y(r).toFixed(1), ty: +(y(r) + 4).toFixed(1), label: pct(r * 100, 0), zero: Math.abs(r) < 1e-9 }); }
  var months = []; pts.forEach(function (p, i) { if (p.date.slice(8) === '01') months.push({ x: +x(i).toFixed(1), label: MON[+p.date.slice(5, 7) - 1] }); });
  var hover = pts.map(function (p, i) { return { x: x(i), date: date(p.date), bot: bot[i] * 100, btc: btc[i] * 100, yb: y(bot[i]), yc: y(btc[i]) }; });
  return { bot: path(bot), btc: path(btc), ticks: ticks, months: months, hover: hover, start: date(pts[0].date, true), end: date(pts[n - 1].date, true),
    lastBot: { x: W, y: +y(bot[n - 1]).toFixed(1) }, lastBtc: { x: W, y: +y(btc[n - 1]).toFixed(1) }, botRet: pct(bot[n - 1] * 100), btcRet: pct(btc[n - 1] * 100), days: n - 1 };
}
function drawdown(opt) {
  var pts = opt.last ? S.slice(-opt.last - 1) : S, n = pts.length, W = opt.W, H = opt.H;
  var dd = function (k) { var pk = pts[0][k]; return pts.map(function (p) { pk = Math.max(pk, p[k]); return p[k] / pk - 1; }); };
  var bot = dd('bot_equity'), btc = dd('btc_equity');
  var lo = Math.min.apply(null, bot.concat(btc)), st = niceStep(-lo); lo = Math.floor(lo / st - 1e-9) * st;
  var y = function (v) { return v / lo * H; }, x = function (i) { return i / (n - 1) * W; };
  var path = function (a, close) { var d = a.map(function (v, i) { return (i ? 'L' : 'M') + x(i).toFixed(1) + ' ' + y(v).toFixed(1); }).join(' '); return close ? d + ' L' + W + ' 0 L0 0 Z' : d; };
  var ticks = []; for (var v = 0; v >= lo - 1e-9; v -= st) { var r = Math.round(v * 1000) / 1000; ticks.push({ y: +y(r).toFixed(1), ty: +(y(r) + 4).toFixed(1), label: pct(r * 100, 0) }); }
  var months = []; pts.forEach(function (p, i) { if (p.date.slice(8) === '01') months.push({ x: +x(i).toFixed(1), label: MON[+p.date.slice(5, 7) - 1] }); });
  var mb = Math.min.apply(null, bot), mc = Math.min.apply(null, btc);
  return { bot: path(bot), botArea: path(bot, true), btc: path(btc), ticks: ticks, months: months, botMax: pct(mb * 100), btcMax: pct(mc * 100) };
}
var HREF = { home: '01%20Home.dc.html', leaderboard: '02%20Leaderboard.dc.html', bot: '03%20Bot%20Page.dc.html', dev: '04%20Developer%20Profile.dc.html',
  methodology: '05%20Methodology.dc.html', signin: '06%20Sign%20In.dc.html', account: '07%20Your%20Bots.dc.html', manage: '08%20Manage%20Bot.dc.html',
  settings: '09%20Settings.dc.html', docs: '10%20Docs.dc.html', legal: '11%20Legal.dc.html', github: 'https://github.com/dhoulkifli/ai-trading-tools' };
window.RK = { D: D, pct: pct, num: num, date: date, month: month, btcWindow: btcWindow, BTC_ANN: BTC_ANN, spark: spark, equity: equity, drawdown: drawdown, HREF: HREF, MINUS: M };
window.dispatchEvent(new Event('rk-ready'));
})();
