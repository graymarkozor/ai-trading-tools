# AI Trading Tools

Open-source crypto trading tools and bots, built in public and explained step by step.

> ⚠️ **Not financial advice.** These are educational tools. Nothing here promises profit. Trading crypto carries a real risk of loss.

## What's inside

| Folder | What it holds | Needs API keys? |
|---|---|---|
| `core/` | Shared code: the connection to the exchange | – |
| `data/` | Scripts that fetch market data (prices, candles) | No |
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
- [ ] Backtesting
- [ ] Paper-trading bot

## Tech

Python + [ccxt](https://github.com/ccxt/ccxt), which supports 100+ exchanges through one interface. Change `EXCHANGE` in `.env` to use another one.

## License

[MIT](LICENSE): you can use, modify and share this code, including commercially, as long as you keep the copyright notice. It comes with no warranty.
