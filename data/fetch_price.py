"""
data/fetch_price.py — your first script: show live prices.

What it does:
    Asks the exchange for the current "ticker" of a few coins and prints
    a small table. A ticker is a snapshot of a market right now:
      - last:   price of the most recent trade
      - change: % move over the last 24 hours
      - volume: how much was traded in 24h, in USDT (quote currency)

Run it from the project folder:
    python3 -m data.fetch_price
    python3 -m data.fetch_price ETH/USDT SOL/USDT     # choose your own pairs

Safety: public data only. No keys, cannot trade.
"""

from __future__ import annotations

import sys

from core.exchange import get_exchange

# A "pair" like BTC/USDT means: the price of 1 BTC, expressed in USDT.
DEFAULT_PAIRS = ["BTC/USDT", "ETH/USDT", "SOL/USDT"]


def format_number(value) -> str:
    """Turn 1234567.891 into '1,234,567.89' (or '-' if missing)."""
    if value is None:
        return "-"
    return f"{value:,.2f}"


def main() -> None:
    # Pairs typed after the command, or the defaults if none were given.
    pairs = sys.argv[1:] or DEFAULT_PAIRS

    exchange = get_exchange()  # public mode: no keys
    print(f"\nLive prices from {exchange.name}\n")
    print(f"{'PAIR':<12}{'LAST':>14}{'24H %':>9}{'24H VOLUME (USDT)':>22}")
    print("-" * 57)

    for pair in pairs:
        try:
            ticker = exchange.fetch_ticker(pair)
        except Exception as error:  # e.g. a typo in the pair name
            print(f"{pair:<12} error: {error}")
            continue

        change = ticker.get("percentage")
        change_text = f"{change:+.2f}%" if change is not None else "-"
        print(
            f"{pair:<12}"
            f"{format_number(ticker.get('last')):>14}"
            f"{change_text:>9}"
            f"{format_number(ticker.get('quoteVolume')):>22}"
        )
    print()


if __name__ == "__main__":
    main()
