"""
data/fetch_candles.py — download price history and save it to a CSV file.

What is a candle?
    A "candle" summarises the price over one time window (1 hour, 1 day...).
    Each candle has 6 numbers, often written OHLCV:
      - time:   when the window started
      - open:   price at the start of the window
      - high:   highest price during the window
      - low:    lowest price during the window
      - close:  price at the end of the window
      - volume: how much was traded during the window
    Charts on MEXC, TradingView etc. are just candles drawn side by side.

Why save them?
    Almost every future tool (screeners, backtests) starts from candle data.
    The CSV opens in Excel / Numbers / Google Sheets.

Run it from the project folder:
    python3 -m data.fetch_candles                       # BTC/USDT, 1h, 200 candles
    python3 -m data.fetch_candles ETH/USDT 1d 365       # pair, timeframe, count

Output goes to data/output/ (ignored by Git — it can be re-downloaded anytime).
Safety: public data only. No keys, cannot trade.
"""

from __future__ import annotations

import csv
import sys
from datetime import datetime, timezone
from pathlib import Path

from core.exchange import get_exchange

OUTPUT_DIR = Path(__file__).parent / "output"


def main() -> None:
    # Read optional settings typed after the command, with safe defaults.
    args = sys.argv[1:]
    pair = args[0] if len(args) > 0 else "BTC/USDT"
    timeframe = args[1] if len(args) > 1 else "1h"  # 1m, 5m, 15m, 1h, 4h, 1d...
    limit = int(args[2]) if len(args) > 2 else 200

    exchange = get_exchange()
    print(f"Downloading {limit} x {timeframe} candles for {pair} from {exchange.name}...")

    # ccxt returns a list of lists: [timestamp_ms, open, high, low, close, volume]
    candles = exchange.fetch_ohlcv(pair, timeframe=timeframe, limit=limit)
    if not candles:
        print("No data returned. Check the pair and timeframe.")
        return

    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
    # BTC/USDT can't be a file name because of the "/", so we use BTC-USDT.
    file_path = OUTPUT_DIR / f"{pair.replace('/', '-')}_{timeframe}.csv"

    with open(file_path, "w", newline="") as f:
        writer = csv.writer(f)
        writer.writerow(["time_utc", "open", "high", "low", "close", "volume"])
        for timestamp_ms, open_, high, low, close, volume in candles:
            # Exchanges count time in milliseconds since 1970; convert to a date.
            time_utc = datetime.fromtimestamp(timestamp_ms / 1000, tz=timezone.utc)
            writer.writerow(
                [time_utc.strftime("%Y-%m-%d %H:%M"), open_, high, low, close, volume]
            )

    first_close, last_close = candles[0][4], candles[-1][4]
    change = (last_close - first_close) / first_close * 100
    print(f"Saved {len(candles)} candles to {file_path}")
    print(f"Close moved from {first_close:,.2f} to {last_close:,.2f} ({change:+.2f}%) over this period.")


if __name__ == "__main__":
    main()
