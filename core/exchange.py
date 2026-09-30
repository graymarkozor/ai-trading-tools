"""
core/exchange.py — the single place where we connect to an exchange.

Why one shared file?
    Every script needs a connection to an exchange. If each script built its
    own, a fix or safety rule would have to be copied everywhere. Instead,
    every tool calls get_exchange() from here.

Two modes:
    - public  (default): no API keys, can only READ market data. Zero risk.
    - private: uses your API keys from .env. Only needed later, for bots
               that check balances or place orders.
"""

from __future__ import annotations  # lets this file run on Python 3.9

import os

import ccxt
from dotenv import load_dotenv

# Read the .env file (if it exists) so os.getenv() can see its values.
load_dotenv()


def get_exchange(private: bool = False) -> ccxt.Exchange:
    """Return a ready-to-use exchange connection.

    private=False -> public data only, no keys needed (safe default).
    private=True  -> loads API_KEY / API_SECRET from .env.
    """
    exchange_id = os.getenv("EXCHANGE", "mexc").lower()

    # ccxt has one class per exchange, e.g. ccxt.mexc, ccxt.binance...
    if not hasattr(ccxt, exchange_id):
        raise ValueError(
            f"Unknown exchange '{exchange_id}'. Check EXCHANGE in your .env file."
        )
    exchange_class = getattr(ccxt, exchange_id)

    settings = {
        # Makes ccxt automatically wait between requests so the exchange
        # doesn't block us for sending too many too fast ("rate limit").
        "enableRateLimit": True,
    }

    if private:
        api_key = os.getenv("API_KEY")
        api_secret = os.getenv("API_SECRET")
        if not api_key or not api_secret:
            raise RuntimeError(
                "Private mode needs API_KEY and API_SECRET in your .env file."
            )
        settings["apiKey"] = api_key
        settings["secret"] = api_secret

    return exchange_class(settings)
