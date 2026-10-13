"""
engine/rules.py — the numbers of the fill model, in one place.

These are the rules the MarginBots leaderboard publishes on its methodology
page. Anyone who replays a bot's signals with this engine uses exactly the
same numbers, so they get exactly the same fills.
"""

from __future__ import annotations

from datetime import timedelta
from decimal import ROUND_HALF_EVEN, Context, Decimal

# Every bot starts with this much virtual cash, in USDT.
START_CASH = Decimal("10000")

# Fee on the traded value of every fill: 0.10%, a conservative retail taker fee.
FEE_RATE = Decimal("0.001")

# Slippage, always against the bot: it buys a little above the reference
# price and sells a little below. 5 bps (0.05%) for BTC and ETH, 15 bps for
# the other pairs, which trade less.
MAJORS = frozenset({"BTC/USDT", "ETH/USDT"})
SLIPPAGE_MAJOR = Decimal("0.0005")
SLIPPAGE_OTHER = Decimal("0.0015")

# Changes smaller than 0.1% of equity are skipped (a target of 0 always
# closes the position fully, however small).
MIN_TRADE_SHARE = Decimal("0.001")

# Candles are one minute long.
ONE_MINUTE = timedelta(minutes=1)

# All the arithmetic runs in this decimal context: 28 significant digits,
# banker's rounding. Fixing it here makes every result identical on every
# computer, which floats would not guarantee once printed and read back.
DECIMAL_CONTEXT = Context(prec=28, rounding=ROUND_HALF_EVEN)


def slippage(symbol: str) -> Decimal:
    return SLIPPAGE_MAJOR if symbol in MAJORS else SLIPPAGE_OTHER
