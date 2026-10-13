# AI Trading Tools

Open-source crypto trading tools and bots, built in public and explained step by step.

> ⚠️ **Not financial advice.** These are educational tools. Nothing here promises profit. Trading crypto carries a real risk of loss.

## What's inside

| Folder | What it holds | Needs API keys? |
|---|---|---|
| `core/` | Shared code: the connection to the exchange | – |
| `data/` | Scripts that fetch market data (prices, candles) | No |
| `engine/` | The fill engine of the MarginBots leaderboard: replays a bot's signals over 1-minute candles, with fees and slippage | No |
| `docs/` | Beginner guides | – |

More folders (screeners, alerts, backtests, bots) will be added as the project grows.

## Quick start (Mac)

First time? Follow the full guide: [docs/01-setup-mac.md](docs/01-setup-mac.md).

```bash
git clone https://github.com/graymarkozor/ai-trading-tools.git
cd ai-trading-tools
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt

python3 -m data.fetch_price                 # live prices
python3 -m data.fetch_candles BTC/USDT 1h   # price history saved to CSV
```

## Replay a bot (the fill engine)

The MarginBots leaderboard prices every bot's signals with the code in `engine/`, so anyone can check its numbers. Download a bot's signals and the candles, then:

```bash
python3 -m engine replay signals.csv candles.csv
```

It writes `fills.csv` (every fill, with its price, fee and slippage), `equity.csv` (the bot's value at each 00:00 UTC, next to buy-and-hold BTC) and `metrics.json` (return, drawdowns, volatility, Sharpe, Sortino and Calmar, for the bot and for BTC, as in [engine/metrics.py](engine/metrics.py)) to `data/output/replay/`. The rules are in [engine/rules.py](engine/rules.py): 10,000 USDT to start, fills at the open of the next 1-minute candle, 5 bps of slippage for BTC and ETH and 15 bps for other pairs, and a 0.10% fee. It needs nothing beyond Python itself.

`signals.csv` has the columns `signal_id`, `received_at` (server time, UTC) and `targets`, the bot's full target as JSON, for example `{"BTC/USDT": 0.5}`. Candle files have the columns `symbol, open_time, open, high, low, close`; files from `data.fetch_candles` work too, with the pair read from the file name.

## Safety rules for this repo

1. **Public data first.** Every tool works without API keys unless it truly needs them.
2. **Secrets never go on GitHub.** Keys live in `.env`, which Git ignores.
3. **No withdrawal permission, ever.** Any API key used here should be read-only, or trade-only at most.
4. **Paper-trade before real money.** Every bot will be tested on past data and with fake money first.

## Roadmap

- [x] Live price viewer
- [x] Candle (price history) downloader
- [ ] Market screener
- [ ] Telegram alerts
- [x] Fill engine: replay signals over candles, with fees and slippage
- [ ] Backtesting
- [ ] Paper-trading bot

## Tech

Python + [ccxt](https://github.com/ccxt/ccxt), which supports 100+ exchanges through one interface. Change `EXCHANGE` in `.env` to use another one.

## License

[MIT](LICENSE): you can use, modify and share this code, including commercially, as long as you keep the copyright notice. It comes with no warranty.
