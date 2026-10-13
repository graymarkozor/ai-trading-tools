"""
engine/replay.py — replay a bot's signals over public candles, offline.

This is how anyone checks a MarginBots bot page: download the bot's signals
and the candles from its page, run the replay, and compare. The same inputs
give the same fills and the same daily equity, to the last digit.

    python3 -m engine replay signals.csv candles.csv
    python3 -m engine replay signals.csv BTC-USDT_1m.csv ETH-USDT_1m.csv --out my-check

Inputs:
  signals.csv  columns signal_id, received_at, targets. received_at is the
               server time (UTC); targets is the bot's full target after the
               signal, as JSON: {"BTC/USDT": 0.5, "ETH/USDT": 0.2}.
  candles      one or more CSV files of 1-minute candles (see candles.py).

Outputs, in --out (data/output/replay/ by default, which git ignores):
  fills.csv    every fill, in order;
  equity.csv   the bot's equity at each 00:00 UTC, next to buy-and-hold BTC
               started at the bot's first fill, with the same slippage and fee.
"""

from __future__ import annotations

import argparse
import csv
import json
import sys
from dataclasses import dataclass, field
from datetime import datetime
from decimal import Decimal
from pathlib import Path

from . import rules
from .candles import CandleBook, load_candles_csv, parse_time
from .fills import Engine, Fill, Mark, NotReady, Signal, fill_minute, midnights_after

DEFAULT_OUT = Path(__file__).resolve().parent.parent / "data" / "output" / "replay"
BENCHMARK_SYMBOL = "BTC/USDT"


@dataclass
class Result:
    fills: list = field(default_factory=list)        # Fill
    marks: list = field(default_factory=list)        # Mark, the bot
    benchmark: list = field(default_factory=list)    # Mark, buy-and-hold BTC
    pending: list = field(default_factory=list)      # Signal not filled: candles missing
    filled_signals: int = 0                          # the bot's own signals that were filled
    final: Mark | None = None


def load_signals_csv(path: str | Path) -> list[Signal]:
    with open(path, newline="") as f:
        rows = list(csv.DictReader(f))
    signals = []
    for row in rows:
        targets = json.loads(row["targets"], parse_float=Decimal, parse_int=Decimal)
        if not isinstance(targets, dict):
            raise ValueError(f"signal {row['signal_id']}: targets must be a JSON object")
        signals.append(Signal(row["signal_id"], parse_time(row["received_at"]), targets))
    return signals


def replay(signals: list[Signal], candles: CandleBook, until: datetime | None = None,
           retired_at: datetime | None = None) -> Result:
    """Fill every signal in order of received_at, and mark the bot (and
    buy-and-hold BTC) at each 00:00 UTC up to `until` (by default, the
    moment the last candle closes). A signal whose candles are missing stops the replay there: the
    ones after it depend on it, so they are returned as pending."""
    result = Result()
    ordered = sorted(signals, key=lambda s: s.received_at)
    if retired_at is not None:
        # Retiring closes every position at the next candle open; later
        # signals don't count.
        ordered = [s for s in ordered if s.received_at < retired_at]
        ordered.append(Signal("retired", retired_at, {}))
    last = candles.last_time()
    end = until or (last + rules.ONE_MINUTE if last else None)
    if not ordered or end is None:
        result.pending = ordered
        return result

    bot = Engine(candles)
    start = fill_minute(ordered[0].received_at)
    # Buy-and-hold BTC from the bot's first fill minute, when the candles
    # include BTC from then on; otherwise there is no benchmark column.
    benchmark = Engine(candles) if candles.has_data_at(BENCHMARK_SYMBOL, start) else None
    if benchmark is not None:
        benchmark.apply(Signal("benchmark", ordered[0].received_at, {BENCHMARK_SYMBOL: Decimal(1)}))
    midnights = midnights_after(start, end)

    def mark_until(limit: datetime) -> None:
        while midnights and midnights[0] <= limit:
            midnight = midnights.pop(0)
            result.marks.append(bot.mark(midnight))
            if benchmark is not None:
                result.benchmark.append(benchmark.mark(midnight))

    for i, signal in enumerate(ordered):
        minute = fill_minute(signal.received_at)
        if minute > end:
            result.pending = ordered[i:]
            break
        mark_until(minute)
        try:
            result.fills.extend(bot.apply(signal))
        except NotReady:
            result.pending = ordered[i:]
            break
        if signal.signal_id != "retired" or retired_at is None:
            result.filled_signals += 1
    if not result.pending:
        mark_until(end)
    result.final = bot.mark(end)
    return result


def fmt(value) -> str:
    if isinstance(value, Decimal):
        text = format(value.normalize(), "f")
        return "0" if text in ("-0", "") else text
    if isinstance(value, datetime):
        return value.strftime("%Y-%m-%dT%H:%M:%SZ")
    return str(value)


def write_fills(path: Path, fills: list[Fill]) -> None:
    columns = ["signal_id", "time", "symbol", "side", "quantity", "reference_price", "price",
               "value", "fee", "slippage_cost"]
    with open(path, "w", newline="") as f:
        writer = csv.writer(f)
        writer.writerow(columns)
        for fill in fills:
            writer.writerow([fmt(getattr(fill, c)) for c in columns])


def write_equity(path: Path, marks: list[Mark], benchmark: list[Mark]) -> None:
    with open(path, "w", newline="") as f:
        writer = csv.writer(f)
        writer.writerow(["time", "equity", "cash", "positions", "btc_buy_and_hold"])
        for i, mark in enumerate(marks):
            positions = json.dumps({s: fmt(q) for s, q in mark.positions.items()})
            btc = fmt(benchmark[i].equity) if i < len(benchmark) else ""
            writer.writerow([fmt(mark.time), fmt(mark.equity), fmt(mark.cash), positions, btc])


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(prog="python3 -m engine replay",
                                     description="Replay a bot's signals over public 1-minute candles.")
    parser.add_argument("signals", help="signals CSV: signal_id, received_at, targets")
    parser.add_argument("candles", nargs="+", help="one or more candle CSV files")
    parser.add_argument("--out", default=str(DEFAULT_OUT), help="folder for fills.csv and equity.csv")
    parser.add_argument("--until", help="mark the bot up to this UTC time (default: when the last candle closes)")
    parser.add_argument("--retired-at", help="the bot was retired at this UTC time")
    args = parser.parse_args(argv)

    candles = CandleBook(c for path in args.candles for c in load_candles_csv(path))
    signals = load_signals_csv(args.signals)
    result = replay(signals, candles,
                    until=parse_time(args.until) if args.until else None,
                    retired_at=parse_time(args.retired_at) if args.retired_at else None)

    out = Path(args.out)
    out.mkdir(parents=True, exist_ok=True)
    write_fills(out / "fills.csv", result.fills)
    write_equity(out / "equity.csv", result.marks, result.benchmark)

    print(f"{result.filled_signals} of {len(signals)} signals filled, {len(result.fills)} fills.")
    if result.final is not None:
        change = (result.final.equity / rules.START_CASH - 1) * 100
        print(f"Equity at {fmt(result.final.time)}: {result.final.equity:.2f} USDT ({change:+.2f}%).")
    if result.benchmark:
        print(f"{len(result.marks)} daily marks; buy-and-hold BTC at the last one: "
              f"{result.benchmark[-1].equity:.2f} USDT.")
    elif result.marks:
        print(f"{len(result.marks)} daily marks; no BTC/USDT candles, so no buy-and-hold BTC column.")
    if result.pending:
        first = result.pending[0]
        print(f"Stopped at signal {first.signal_id}: its candles are missing. Add them and replay again.")
    print(f"Written: {out / 'fills.csv'} and {out / 'equity.csv'}")
    return 1 if result.pending else 0


if __name__ == "__main__":
    sys.exit(main())
