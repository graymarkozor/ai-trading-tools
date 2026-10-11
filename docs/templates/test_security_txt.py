"""
tests/test_security_txt.py — security.txt must be valid and not expired (RFC 9116).

TEMPLATE: copy to tests/ once the site is served from a public domain, and set
SECURITY_TXT to where the site publishes .well-known/security.txt.
Battery protocol: one PASS or FAIL line per check, non-zero exit on failure.
"""

from __future__ import annotations

import sys
import traceback
from datetime import datetime, timedelta, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SECURITY_TXT = ROOT / ".well-known" / "security.txt"
PASS_TOKEN = "  " + "PASS" + "  "
FAIL_TOKEN = "  " + "FAIL" + "  "
WARN_BEFORE = timedelta(days=30)  # fail early enough to renew calmly

CHECKS = []


def check(function):
    CHECKS.append(function)
    return function


def fields() -> dict[str, list[str]]:
    result: dict[str, list[str]] = {}
    for line in SECURITY_TXT.read_text().splitlines():
        if ":" in line and not line.startswith("#"):
            key, value = line.split(":", 1)
            result.setdefault(key.strip().lower(), []).append(value.strip())
    return result


@check
def required_fields_are_present():
    found = fields()
    assert found.get("contact"), "Contact is required"
    assert len(found.get("expires", [])) == 1, "exactly one Expires is required"
    assert "[" not in SECURITY_TXT.read_text(), "placeholders [like this] are still there"


@check
def expires_is_in_the_future_and_within_a_year():
    raw = fields()["expires"][0].replace("Z", "+00:00")
    expires = datetime.fromisoformat(raw)
    now = datetime.now(timezone.utc)
    assert expires - now > WARN_BEFORE, f"Expires {raw} is less than {WARN_BEFORE.days} days away: renew it"
    assert expires - now < timedelta(days=366), "RFC 9116 recommends an Expires less than a year away"


def main() -> int:
    failed = 0
    for function in CHECKS:
        try:
            function()
            print(PASS_TOKEN + function.__name__)
        except Exception:
            failed += 1
            print(FAIL_TOKEN + function.__name__)
            traceback.print_exc(file=sys.stdout)
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())
