# MarginBots: MVP spec

*Status: draft · Last updated: 2026-10-12*

A neutral scoreboard for trading bots, starting with crypto. We don't trust anyone's numbers: we compute them ourselves.

## TL;DR

- Bots send **trading signals** to a webhook. We **paper-trade** them ourselves on public market data, with fees and slippage.
- Performance counts **only from the day a bot joins**. No backtests, no imported history, no edits, no deletions.
- Every bot gets a public page with its equity curve, drawdown and risk-adjusted metrics **next to buy-and-hold BTC**.
- Bots are ranked only after **90 days and 20 fills**. Before that they are "provisional".
- The MVP is **analytics only**: no copy trading, no payments, no paid placement.
- The fill and metrics engine is **open source in this repo**, so anyone can recompute our numbers.

## 1. Problem statement

People shopping for a trading bot cannot check the performance they are shown. Backtests can be tuned until they look perfect, P&L screenshots are easy to fake, and exchange copy-trading leaderboards cover one platform and are gamed with throwaway accounts. Honest bot developers have no credible way to prove a track record, so they get lumped in with scammers. The result: buyers lose money on bots that never had an edge, and good developers can't get noticed.

## 2. Goals

1. **Trust.** Every published number can be reproduced from the raw signals and public candles by our open-source replay script. Target: 100%, checked weekly.
2. **Supply.** 30 third-party bots actively sending signals within 60 days of public launch.
3. **Ranked content.** At least 10 third-party bots reach Ranked status within 120 days of launch.
4. **Value to developers.** At least 30% of developers with a Ranked bot link to their bot page from elsewhere (README, website, social). This shows the verification is worth something to them.
5. **Learning.** Find out whether people want real-money verification and other asset classes enough to build them (count inbound requests).

## 3. Non-goals (v1)

| Out of scope | Why |
|---|---|
| Backtest uploads or imported history | Can't be verified. Ranking them would undo the whole product. |
| Real-money tracking via exchange API keys | Key handling, more security risk, more work. Designed for later (P2). |
| Copy trading, signal subscriptions, payments, affiliate links | Moves the product into regulated territory and conflicts with neutrality. Needs legal advice first. |
| Stocks, forex, futures | Different data, calendars and costs. Crypto first, but the design leaves room (P2). |
| Leverage, shorts, perpetual futures | Needs funding rates and a liquidation model. P1. |
| High-frequency or sub-minute strategies | The fill model works at 1-minute resolution and can't represent them honestly. |
| Comments, follows, social feed | Moderation burden, and not needed to prove the core idea. |

## 4. Integrity rules (non-negotiable)

These rules *are* the product. Every requirement below exists to enforce one of them.

1. **Forward-only.** A bot's record starts at its first accepted signal. Nothing before that counts.
2. **We price the fills.** Bots say *what* they want to hold. The platform decides *at what price*, from public market data. A bot never reports its own prices or fills.
3. **Server time only.** Signals are timestamped by our server on receipt. Client timestamps are ignored.
4. **Append-only.** Signals and fills can't be edited or deleted, by the developer or by us.
5. **No hiding losers.** A bot can be retired, never deleted. A developer's profile lists every bot they ever ran, retired ones included.
6. **Limited lottery tickets.** At most 3 active bots per developer account, so nobody can launch 50 random bots and advertise the lucky one.
7. **Costs always on.** Every fill pays a fee and slippage.
8. **Earned rank only.** Bots are ranked only after the minimum track record. Placement is never for sale.
9. **Always a benchmark.** Every metric is shown next to the same metric for buy-and-hold BTC over the same period.

## 5. How it works

### 5.1 Signal format: target weights

A signal says what share of the bot's equity it wants in each asset, not "buy X coins". This makes signals stateless (sending the same signal twice changes nothing), sizes positions the same way for every bot, and fits almost any strategy.

```http
POST /v1/signals
Content-Type: application/json

{
  "bot_id": "bot_7Hq2",
  "secret": "…",
  "targets": { "BTC/USDT": 0.5, "ETH/USDT": 0.2 },
  "client_ref": "optional-idempotency-key"
}
```

- `0.5` means 50% of equity in that asset; `0` means flat. Long-only in v1: weights in `[0, 1]`, total ≤ 1. The rest stays in cash (USDT).
- Symbols not named in the signal keep their current target.
- The secret goes in the body because TradingView alerts can't set HTTP headers. This makes TradingView work with no adapter.
- Response: `202 Accepted` with `signal_id` and the server's `received_at`, or `4xx` with a reason.

### 5.2 Fill model (deterministic and reproducible)

For a signal received at server time `t`:

1. Wait for the first 1-minute candle that **opens after `t`**. Its open is the reference price. Look-ahead is impossible because that price doesn't exist yet when the signal arrives.
2. Size the order: `target_weight × equity − current position value`, at the reference price. Skip changes smaller than 0.1% of equity, except a target of `0`, which always closes the position fully.
3. Apply **slippage** against the bot: 5 bps for BTC and ETH, 15 bps for the rest of the universe.
4. Charge a **0.10% fee** on the traded value (a conservative retail taker fee).
5. Record the fill. Every bot starts with 10,000 virtual USDT.

The only inputs are the signal log and public candles, so anyone can re-run the engine and get identical numbers.

### 5.3 Universe and reference data

- One reference exchange and its ~20 most liquid USDT spot pairs. Illiquid coins are excluded so the slippage assumptions stay honest and nobody can pump a micro-cap their bot holds.
- 1-minute candles are collected continuously with `ccxt` (building on `data/fetch_candles.py`), with gap detection and backfill.

### 5.4 Metrics

Equity is marked daily at 00:00 UTC. Annualization uses 365 days because crypto trades every day. Risk-free rate = 0 in v1. The BTC benchmark pays the same entry fee as a bot.

| Metric | Shown when |
|---|---|
| Return since start | Always |
| Max drawdown, current drawdown | Always |
| Number of fills, fees + slippage paid, time in market | Always |
| Annualized return, volatility, Sharpe, Sortino, Calmar | After 90 days (annualizing a few weeks of data is misleading) |
| The same metrics for buy-and-hold BTC over the same period | Next to every metric |

### 5.5 Status and ranking

- **Provisional:** fewer than 90 days since the first fill, or fewer than 20 fills. Listed in a "New bots" table by start date, unranked, without annualized metrics.
- **Ranked:** at least 90 days and 20 fills. Sorted by Sharpe by default; can also be sorted by return or max drawdown.
- **Retired:** the developer stopped it, irreversibly. Positions close at the next candle open; the record is frozen and stays public.

A bot that stops sending signals isn't retired automatically. It keeps its last positions, marked to market, which is what would happen with real money.

### 5.6 Delayed public trade log

Fills and signals appear on the bot page **24 hours after they happen**. The equity curve and metrics update daily. This keeps copycats from following a developer's signals in real time while keeping everything verifiable.

## 6. Users and stories

**Personas**

- **Bot developer:** an indie dev or hobby quant with a working bot who wants credibility, users or buyers.
- **Bot shopper:** a retail trader deciding whether to trust, or pay for, a bot they've seen advertised.
- **Operator:** you, keeping the system honest and running.

**Bot developer**

1. As a bot developer, I want to connect my bot with plain HTTP requests or TradingView alerts so that I don't have to rewrite it or hand over my code.
2. As a bot developer, I want to see each signal accepted or rejected with a reason so that I can fix integration bugs in minutes.
3. As a bot developer, I want a public page I can link to so that people can check my track record without having to trust me.
4. As a bot developer, I want my trades published with a delay so that nobody can copy my signals in real time.
5. As a bot developer, I want to retire a bot I've stopped running so that it's clearly marked inactive (knowing its record stays).

**Bot shopper**

6. As a bot shopper, I want to see a bot's verified record against buy-and-hold BTC so that I know whether it beats simply holding.
7. As a bot shopper, I want to see max drawdown next to return so that I know how much pain came with the gains.
8. As a bot shopper, I want to see every bot a developer has ever run so that I can spot someone who launched ten and only advertises the winner.
9. As a bot shopper, I want to read exactly how fills and fees are computed so that I can judge how realistic the numbers are.
10. As a bot shopper, I want young bots clearly labelled provisional so that I don't mistake one good month for skill.

**Operator**

11. As the operator, I want a health page showing data gaps and late fills so that I can fix them before they distort records.
12. As the operator, I want to suspend an abusive account without deleting its history so that records stay intact.

**Edge cases**

- A signal arrives while candles for that symbol are missing → the fill waits for backfill. With no data after 15 minutes, the signal is marked `failed_no_data`, shown on the bot page, and the position stays unchanged.
- The same `client_ref` is sent twice → the second request returns the first signal's id and creates no new fill.
- A symbol outside the universe → rejected (`unknown_symbol`).
- Weights totalling more than 1 → rejected (`over_allocated`).
- More than 60 signals per hour → rejected (`rate_limited`).
- A leaked secret → the developer rotates it and the old one stops working immediately.
- The exchange delists a pair the bot holds → the position closes at the last price, with a note on the page.

## 7. Requirements

### P0: must have to launch

**P0-1 Developer accounts and bots**
- [ ] Sign in with GitHub (suits a developer audience and is harder to mass-create than email accounts).
- [ ] Create a bot with a name, short description and optional link. It gets a `bot_id` and a secret shown once.
- [ ] Secrets can be rotated and are stored hashed.
- [ ] Creating a 4th active bot is refused with a clear message.
- [ ] A bot with at least one fill can't be deleted, only retired.

**P0-2 Signal webhook**
- [ ] Accepts the format in 5.1, authenticated by `bot_id` + secret in the body.
- [ ] Stores every request, accepted or rejected, with the server `received_at`, in an append-only table.
- [ ] Validates: known symbol, weights in `[0, 1]`, total ≤ 1, at most 60 signals/hour per bot, idempotency on `client_ref`.
- [ ] Responds in under 500 ms (p95).
- [ ] The developer dashboard lists the last 100 signals with status and reject reason.

**P0-3 Market data collector**
- [ ] Collects 1-minute candles for every symbol in the universe from the reference exchange.
- [ ] Detects gaps and backfills them. Gaps longer than 15 minutes alert the operator.

**P0-4 Fill engine**
- [ ] Implements 5.2 exactly. The same signals and candles always produce the same fills (unit-tested).
- [ ] At least 99.5% of accepted signals are filled within 2 minutes of receipt.
- [ ] Lives in this public repo as a plain Python package, runnable offline from CSVs of candles and signals (`replay` command).

**P0-5 Daily equity and metrics**
- [ ] A daily job marks every bot at 00:00 UTC and computes the 5.4 metrics for the bot and the BTC benchmark.
- [ ] Formulas match the methodology page, with unit tests against hand-computed examples.

**P0-6 Bot page (public)**
- [ ] Equity curve against BTC buy-and-hold (both starting from the same value), drawdown chart, and a metrics table with a benchmark column.
- [ ] Status (Provisional / Ranked / Retired), start date and days live.
- [ ] Fill and signal log, delayed by 24 hours.
- [ ] Links to the developer profile and the methodology page.

**P0-7 Leaderboard (public)**
- [ ] Ranked table: name, developer, days live, return, max drawdown, Sharpe, and BTC's Sharpe over the same period.
- [ ] "New bots" table: provisional bots by start date, unranked.
- [ ] No sponsored or featured slots.

**P0-8 Developer profile (public)**
- [ ] Lists every bot the developer has created, retired and failed ones included, with key metrics.

**P0-9 Methodology page**
- [ ] Explains the integrity rules, fill model, fee and slippage numbers, metric formulas, ranking thresholds and known limitations.
- [ ] Links to the engine source code and replay instructions.

**P0-10 Guardrails**
- [ ] A visible disclaimer on every page: paper trading, past results, not financial advice.
- [ ] No buttons to copy, follow, subscribe or pay.

### P1: fast follows

- **Embeddable badge** (first fast-follow): an SVG for READMEs and websites showing status, days live and Sharpe, linking to the bot page. It's how developers promote their bots without compromising the rankings, and it brings visitors to the site.
- **TradingView guide:** a ready-to-paste alert message and a step-by-step doc.
- **Shorts and perpetual futures:** weights in `[-1, 1]`, funding rates charged, a leverage cap.
- **Better benchmark:** buy-and-hold of the assets the bot actually trades, plus beta and correlation to BTC (shows when "alpha" is really just market exposure).
- **Luck-aware statistics:** a probabilistic Sharpe ratio or confidence interval on the bot page, and a deflated Sharpe that accounts for how many bots a developer has run.
- **Public audit trail:** a daily hash of the signal log (hash chain), proving we never rewrote history.
- Monthly returns grid; CSV export of equity and fills.
- An email to the developer when their signals start being rejected.

### P2: later (design for it now)

- **Real-money verification** with read-only exchange API keys (`ccxt` `fetch_my_trades`). → Give every fill a `source` field (`paper` / `exchange`) from day one.
- **Other asset classes** (stocks via broker APIs, forex). → Instruments get `asset_class` and `venue` fields. Annualization and the trading calendar depend on the asset class (252 trading days for stocks vs 365 for crypto).
- **Revenue that never touches ranking:** paid verification tiers, deeper analytics, API access. Legal review first.
- Several reference exchanges, each with its own cost model.

## 8. Technical sketch

A suggestion, kept small enough for one developer.

```
Bot / TradingView ──POST──▶ API (FastAPI) ──▶ signals (append-only)
                                                      │
Exchange ──ccxt──▶ candle collector ──▶ candles       │
                                          │           ▼
                                          └──▶ fill engine ──▶ fills, positions
                                                      │
                               daily job ──▶ equity_daily, metrics
                                                      │
                                    public pages ◀────┘ (read-only)
```

- **Python throughout**, like the rest of the repo: FastAPI for the API and pages, one worker process for the collector and fill engine, Postgres for storage.
- **Tables:** `developers`, `bots`, `signals`, `candles`, `fills`, `positions`, `equity_daily`, `metrics`. The app's database user has no UPDATE or DELETE rights on `signals` and `fills`.
- **Charts:** a lightweight JavaScript charting library on server-rendered pages. No single-page app needed.
- **Hosting:** the collector and fill engine need an always-on process (a small VPS or container host). Serverless functions alone won't do.
- **Fits the README roadmap:** the fill engine *is* the paper-trading engine, and replaying signals over historical candles *is* backtesting.

## 9. Success metrics

**Leading (first 30 days after public launch)**

| Metric | Target | How measured |
|---|---|---|
| Developer sign-ups | 50 | `developers` count |
| Bots sending a valid signal within 48 h of creation | ≥ 60% | `bots` joined with first accepted signal |
| Rejected signals after a bot's first day | < 5% | `signals` by status |
| Signals filled within 2 minutes | ≥ 99.5% | fill time minus `received_at` |
| Bots still sending signals 30 days after creation | ≥ 50% | last signal date |

**Lagging (90 to 180 days)**

| Metric | Target | How measured |
|---|---|---|
| Third-party bots reaching Ranked | ≥ 10 by day 120 | bot status |
| Ranked developers linking to their page from elsewhere | ≥ 30% | referrers and badge loads |
| Monthly unique visitors to bot pages | 1,000 by month 6 (hypothesis) | analytics |
| Weekly replay matches published numbers | 100% | CI job re-running the engine |
| Requests for real-money verification or stocks | ≥ 5 | tagged feedback |

## 10. Open questions

| Question | Who answers | Blocking? |
|---|---|---|
| Does publishing ranked performance of third-party strategies count as investment advice or financial promotion where you and your users are (e.g. EU rules, MiCA, national law)? | Legal | Before **public** launch, not before building |
| If a developer deletes their account, can we keep their bots' records in anonymized form under privacy law? | Legal | Before public launch |
| Which reference exchange? `.env` defaults to MEXC. A venue with deeper liquidity and more trusted volume (e.g. Binance, Coinbase, Kraken) makes the slippage numbers more credible. Check API access from the hosting region. | Engineering | Before P0-3 |
| Are 5/15 bps slippage and a 0.10% fee realistic? Calibrate against a few small real trades. | Data | Before launch, not before building |
| Is 24 hours the right delay for the trade log? Ask beta developers. | User research | No |
| How many beta developers run shorts or perps? Decides the order of P1 work. | User research | No |
| Should the web app live in this repo or a separate one? (The engine stays here.) | You | Before Phase 1 |
| ~~Name and domain.~~ Decided on 2026-10-12: the name is MarginBots, and the owner has bought the domain. | You | Answered |

## 11. Timeline and phasing

**The 90-day ranking rule means the leaderboard stays empty for three months unless bots start early.** Run your own seed bots as soon as the fill engine works, and bring in beta bots before the public launch.

| Phase | Weeks | Outcome |
|---|---|---|
| 0. Engine | 1–2 | Candle collector, fill engine and metrics as a library, with tests and the `replay` command. Start 2–3 of your own seed bots on it. |
| 1. Intake | 3–5 | API, database, GitHub sign-in, bot creation, developer dashboard. |
| 2. Public pages | 6–8 | Bot page, leaderboard, developer profile, methodology. Private beta with ~10 developers. |
| 3. Public launch | ~9 | Legal questions answered. Seed bots have about 7 weeks of history. They become Ranked around week 15, beta bots around week 19. |
| 4. Fast follows | 10+ | Badge first, then the rest of P1 in the order beta feedback suggests. |
