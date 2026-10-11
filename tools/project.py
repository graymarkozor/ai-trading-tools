"""
tools/project.py — the shared commands for this repo, for people and code agents.

    python3 tools/project.py setup [--check]   install dependencies, only if they changed
    python3 tools/project.py test [NAME]       run every test suite, or just one
    python3 tools/project.py history [...]     show version titles from CHANGELOG.md

Why one file?
    PROJECT_GUIDE.md tells everyone (Claude, Codex, humans) to use these
    commands instead of rediscovering the steps each time.

Rules for this file (PROJECT_GUIDE.md, "Commandes"):
    - Python standard library only, so it runs before anything is installed.
    - It never pushes, deploys or picks a version number.
"""

from __future__ import annotations  # lets this file run on Python 3.9

import argparse
import collections
import hashlib
import json
import os
import platform
import re
import shutil
import subprocess
import sys
import time
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

# The battery protocol: a suite fails on a non-zero exit code or on the exact
# FAIL token in its output; passes are counted with the exact PASS token.
# Built by concatenation so this file never prints them by accident.
PASS_TOKEN = "  " + "PASS" + "  "
FAIL_TOKEN = "  " + "FAIL" + "  "

SUITE_SUFFIXES = (".py", ".js", ".mjs", ".cjs", ".sh")
MANIFESTS = ("requirements.txt", "package.json", "package-lock.json")
STAMP = Path(".cache") / "setup-stamp.json"
LOG_DIR = Path(".cache") / "test-logs"
FAILED_OUTPUT_TAIL = 40  # lines of a failed suite shown by a full battery run

HISTORY_LINES_DEFAULT, HISTORY_LINES_MAX = 80, 1000
HISTORY_LIMIT_DEFAULT, HISTORY_LIMIT_MAX = 10, 100
VERSION_HEADING = re.compile(r"^## (v\S+) - (.+?)\s*$")


# ----------------------------------------------------------------- setup


def venv_python(root: Path) -> Path:
    """The Python inside .venv (Windows keeps it in Scripts/)."""
    if os.name == "nt":
        return root / ".venv" / "Scripts" / "python.exe"
    return root / ".venv" / "bin" / "python"


def tool_version(command: list[str]) -> str | None:
    """'v22.1.0' for ['node', '--version'], or None if the tool is missing."""
    try:
        result = subprocess.run(command, capture_output=True, text=True, check=True)
    except (OSError, subprocess.CalledProcessError):
        return None
    return (result.stdout or result.stderr).strip()


def fingerprint(root: Path) -> dict:
    """What an install depends on: the declared manifests and interpreter versions."""
    manifests = {
        name: hashlib.sha256((root / name).read_bytes()).hexdigest()
        for name in MANIFESTS
        if (root / name).is_file()
    }
    result: dict = {"manifests": manifests}
    if "requirements.txt" in manifests:
        result["python"] = platform.python_version()  # the Python that builds .venv
    if "package.json" in manifests:
        result["node"] = tool_version(["node", "--version"])
        result["npm"] = tool_version(["npm", "--version"])
    return result


def read_stamp(root: Path) -> dict | None:
    try:
        return json.loads((root / STAMP).read_text())
    except (OSError, ValueError):
        return None


def install_reasons(root: Path, current: dict, stamp: dict | None) -> list[str]:
    """Why an install is needed. An empty list means everything is up to date."""
    manifests = current["manifests"]
    reasons = []
    if "requirements.txt" in manifests and not venv_python(root).exists():
        reasons.append(".venv does not exist yet")
    if "package.json" in manifests and not (root / "node_modules").is_dir():
        reasons.append("node_modules does not exist yet")
    if stamp is None:
        reasons.append(f"no record of a previous install ({STAMP})")
        return reasons
    old = stamp.get("manifests", {})
    for name in sorted(set(old) | set(manifests)):
        if old.get(name) != manifests.get(name):
            reasons.append(f"{name} changed")
    for tool in ("python", "node", "npm"):
        if stamp.get(tool) != current.get(tool):
            reasons.append(f"{tool} version changed ({stamp.get(tool)} -> {current.get(tool)})")
    return reasons


def run_step(command: list[str], root: Path) -> bool:
    print("$ " + " ".join(command), flush=True)
    try:
        return subprocess.run(command, cwd=root).returncode == 0
    except OSError as error:
        print(f"Could not run {command[0]}: {error}")
        return False


def setup(root: Path, check: bool) -> int:
    current = fingerprint(root)
    if not current["manifests"]:
        print("Nothing declared (no requirements.txt or package.json): nothing to install.")
        return 0

    stamp = read_stamp(root)
    reasons = install_reasons(root, current, stamp)
    if not reasons:
        print("Dependencies are up to date: nothing to install.")
        return 0
    if check:
        print("An install is needed: " + "; ".join(reasons) + ".")
        print("Run: python3 tools/project.py setup")
        return 1

    print("Installing because: " + "; ".join(reasons) + ".")
    manifests = current["manifests"]
    if "requirements.txt" in manifests:
        python = venv_python(root)
        # A different Python version needs a fresh .venv, not a reinstall into the old one.
        rebuild = python.exists() and stamp is not None and stamp.get("python") != current["python"]
        if not python.exists() or rebuild:
            command = [sys.executable, "-m", "venv"] + (["--clear"] if rebuild else []) + [".venv"]
            if not run_step(command, root):
                return 1
        pip = [str(python), "-m", "pip", "install", "--disable-pip-version-check", "-r", "requirements.txt"]
        if not run_step(pip, root):
            return 1
    if "package.json" in manifests:
        npm = shutil.which("npm")
        if npm is None:
            print("package.json is declared but npm is not installed.")
            return 1
        if not run_step([npm, "ci" if "package-lock.json" in manifests else "install"], root):
            return 1

    (root / STAMP).parent.mkdir(parents=True, exist_ok=True)
    (root / STAMP).write_text(json.dumps(current, indent=2, sort_keys=True) + "\n")
    print("Install finished.")
    return 0


# ------------------------------------------------------------------ test

SuiteResult = collections.namedtuple("SuiteResult", "name ok exit_code passes seconds output")


def find_suites(root: Path) -> list[Path]:
    tests = root / "tests"
    if not tests.is_dir():
        return []
    suites = [
        path for path in tests.iterdir()
        if path.is_file() and path.name.startswith("test_") and path.suffix in SUITE_SUFFIXES
    ]
    return sorted(suites, key=lambda path: path.name)


def resolve_suites(root: Path, name: str) -> list[Path]:
    """Accept 'example', 'test_example.py' or 'tests/test_example.py'."""
    wanted = Path(name).name
    if not wanted.startswith("test_"):
        wanted = "test_" + wanted
    suites = find_suites(root)
    if Path(wanted).suffix in SUITE_SUFFIXES:
        return [suite for suite in suites if suite.name == wanted]
    return [suite for suite in suites if suite.stem == wanted]


def interpreter_for(root: Path, suite: Path) -> tuple[list[str] | None, str]:
    """The command that runs a suite, and the name of the tool it needs."""
    if suite.suffix == ".py":
        python = venv_python(root)
        return [str(python) if python.exists() else sys.executable], "python"
    tool = "node" if suite.suffix in (".js", ".mjs", ".cjs") else "bash"
    found = shutil.which(tool)
    return ([found] if found else None), tool


def run_suite(root: Path, suite: Path) -> SuiteResult:
    command, tool = interpreter_for(root, suite)
    if command is None:
        # A missing interpreter fails the suite: nothing is skipped silently.
        return SuiteResult(suite.name, False, None, 0, 0.0, f"{tool} is not installed, so {suite.name} cannot run.\n")
    start = time.monotonic()
    process = subprocess.run(
        command + [str(suite)],
        cwd=root,
        stdout=subprocess.PIPE,
        stderr=subprocess.STDOUT,
        text=True,
        errors="replace",
    )
    output = process.stdout or ""
    ok = process.returncode == 0 and FAIL_TOKEN not in output
    return SuiteResult(
        suite.name, ok, process.returncode, output.count(PASS_TOKEN), time.monotonic() - start, output
    )


def save_log(root: Path, result: SuiteResult) -> Path:
    log = root / LOG_DIR / (result.name + ".log")
    log.parent.mkdir(parents=True, exist_ok=True)
    log.write_text(result.output)
    return log


def describe(result: SuiteResult) -> str:
    status = "ok" if result.ok else "failed"
    details = f"{result.passes} passed"
    if not result.ok:
        details = ("interpreter missing" if result.exit_code is None else f"exit {result.exit_code}") + ", " + details
    return f"{status:<7} {result.name:<32} {details}  ({result.seconds:.1f}s)"


def battery_jobs() -> int:
    value = os.environ.get("BATTERY_JOBS")
    if not value:
        return os.cpu_count() or 2
    if not value.isdigit() or int(value) < 1:
        raise ValueError(f"BATTERY_JOBS must be a whole number of at least 1, not {value!r}.")
    return int(value)


def test(root: Path, name: str | None) -> int:
    if name is not None:
        matches = resolve_suites(root, name)
        if len(matches) != 1:
            available = ", ".join(suite.name for suite in find_suites(root)) or "none"
            problem = "No suite matches" if not matches else "Several suites match"
            print(f"{problem} {name!r}. Available: {available}.")
            return 1
        result = run_suite(root, matches[0])
        print(describe(result))
        if not result.ok:
            print(f"Full log: {save_log(root, result)}")
        return 0 if result.ok else 1

    suites = find_suites(root)
    if not suites:
        print("No test suites found (tests/test_*.py, .js, .mjs, .cjs or .sh).")
        return 1
    try:
        jobs = battery_jobs()
    except ValueError as error:
        print(error)
        return 2
    with ThreadPoolExecutor(max_workers=jobs) as pool:
        results = list(pool.map(lambda suite: run_suite(root, suite), suites))

    for result in results:  # reported in file name order, whatever finished first
        print(describe(result))
    failed = [result for result in results if not result.ok]
    for result in failed:
        lines = result.output.splitlines()
        print(f"\n--- {result.name}: last {min(len(lines), FAILED_OUTPUT_TAIL)} of {len(lines)} lines")
        print("\n".join(lines[-FAILED_OUTPUT_TAIL:]))
        print(f"Full log: {save_log(root, result)}")
    passes = sum(result.passes for result in results)
    print(f"\n{len(results)} suites, {len(failed)} failed, {passes} checks passed.")
    return 1 if failed else 0


# --------------------------------------------------------------- history


def parse_changelog(text: str) -> list[dict]:
    """Version entries ('## vN - Title' headings), newest first as written."""
    entries: list[dict] = []
    current = None
    for line in text.splitlines():
        if line.startswith("## "):
            match = VERSION_HEADING.match(line)
            current = {"version": match.group(1), "title": match.group(2), "lines": [line]} if match else None
            if current is not None:
                entries.append(current)
        elif current is not None:
            current["lines"].append(line)
    return entries


def history(root: Path, search: str | None, version: str | None, lines: int, limit: int) -> int:
    changelog = root / "CHANGELOG.md"
    if not changelog.is_file():
        print("CHANGELOG.md not found.")
        return 1
    entries = parse_changelog(changelog.read_text())
    if version is not None:
        wanted = version.lower() if version.lower().startswith("v") else "v" + version.lower()
        entries = [entry for entry in entries if entry["version"].lower() == wanted]
    if search is not None:
        needle = search.lower()
        entries = [entry for entry in entries if needle in "\n".join(entry["lines"]).lower()]
    if not entries:
        print("No version entry found.")
        return 1

    if version is not None:
        body = entries[0]["lines"]
        while body and not body[-1].strip():
            body = body[:-1]
        print("\n".join(body[:lines]))
        if len(body) > lines:
            print(f"... {len(body) - lines} more lines (use --lines).")
        return 0
    for entry in entries[:limit]:
        print(f"{entry['version']} - {entry['title']}")
    return 0


# ------------------------------------------------------------------ main


def bounded(maximum: int):
    """argparse type: a whole number from 1, capped at `maximum`."""
    def parse(value: str) -> int:
        if not value.isdigit() or int(value) < 1:
            raise argparse.ArgumentTypeError(f"expected a whole number of at least 1, not {value!r}")
        return min(int(value), maximum)
    return parse


def main(argv: list[str] | None = None, root: Path = ROOT) -> int:
    parser = argparse.ArgumentParser(prog="python3 tools/project.py", description="Shared commands for this repo.")
    commands = parser.add_subparsers(dest="command")

    setup_parser = commands.add_parser("setup", help="install declared dependencies when they changed")
    setup_parser.add_argument("--check", action="store_true", help="report only; exit 1 if an install is needed")

    test_parser = commands.add_parser("test", help="run the battery, or one suite")
    test_parser.add_argument("name", nargs="?", help="'example', 'test_example.py' or 'tests/test_example.py'")

    history_parser = commands.add_parser("history", help="show version titles from CHANGELOG.md")
    history_parser.add_argument("--search", help="only versions whose entry contains this text")
    history_parser.add_argument("--version", help="print one entry, e.g. v1")
    history_parser.add_argument("--lines", type=bounded(HISTORY_LINES_MAX), default=HISTORY_LINES_DEFAULT,
                                help=f"lines of an entry to print (default {HISTORY_LINES_DEFAULT}, at most {HISTORY_LINES_MAX})")
    history_parser.add_argument("--limit", type=bounded(HISTORY_LIMIT_MAX), default=HISTORY_LIMIT_DEFAULT,
                                help=f"titles to list (default {HISTORY_LIMIT_DEFAULT}, at most {HISTORY_LIMIT_MAX})")

    args = parser.parse_args(argv)
    if args.command == "setup":
        return setup(root, args.check)
    if args.command == "test":
        return test(root, args.name)
    if args.command == "history":
        return history(root, args.search, args.version, args.lines, args.limit)
    parser.print_help()
    return 2


if __name__ == "__main__":
    sys.exit(main())
