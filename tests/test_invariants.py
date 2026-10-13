"""
tests/test_invariants.py — the project rules listed in PROJECT_GUIDE.md ("Invariants du projet").

Each check reads the code as text (no network, no installed packages needed).
Battery protocol: one PASS or FAIL line per check, non-zero exit on failure.
Run it alone with:  python3 tools/project.py test invariants
"""

from __future__ import annotations

import ast
import importlib.util
import subprocess
import sys
import sysconfig
import traceback
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PASS_TOKEN = "  " + "PASS" + "  "
FAIL_TOKEN = "  " + "FAIL" + "  "

# Folders holding the trading code. tests/ and tools/ are not trading code.
CODE_DIRS = ["core", "data", "engine"]
# ccxt methods that move money out of an exchange account.
MONEY_OUT = {"withdraw", "transfer"}

CHECKS = []


def check(function):
    CHECKS.append(function)
    return function


def python_files():
    for folder in CODE_DIRS:
        yield from sorted((ROOT / folder).rglob("*.py"))


def calls(tree: ast.AST):
    for node in ast.walk(tree):
        if isinstance(node, ast.Call):
            yield node


def called_name(call: ast.Call) -> str | None:
    if isinstance(call.func, ast.Name):
        return call.func.id
    if isinstance(call.func, ast.Attribute):
        return call.func.attr
    return None


@check
def secrets_never_go_to_github():
    ignored = {line.strip() for line in (ROOT / ".gitignore").read_text().splitlines()}
    assert ".env" in ignored, ".gitignore must list .env"
    values = {}
    for line in (ROOT / ".env.example").read_text().splitlines():
        if "=" in line and not line.lstrip().startswith("#"):
            key, value = line.split("=", 1)
            values[key.strip()] = value.strip()
    for key in ("API_KEY", "API_SECRET"):
        assert values.get(key) == "", f".env.example must leave {key} empty, found {values.get(key)!r}"
    tracked = subprocess.run(
        ["git", "ls-files", "--", ".env", ".env.*", "*/.env"],
        cwd=ROOT, capture_output=True, text=True, check=True,
    ).stdout.split()
    assert [name for name in tracked if not name.endswith(".env.example")] == [], f"tracked secret files: {tracked}"


@check
def public_data_first():
    tree = ast.parse((ROOT / "core" / "exchange.py").read_text())
    function = next(node for node in ast.walk(tree) if isinstance(node, ast.FunctionDef) and node.name == "get_exchange")
    names = [arg.arg for arg in function.args.args]
    default = function.args.defaults[names.index("private") - (len(names) - len(function.args.defaults))]
    assert isinstance(default, ast.Constant) and default.value is False, "get_exchange must default to private=False"
    for path in sorted((ROOT / "data").rglob("*.py")):
        for call in calls(ast.parse(path.read_text())):
            if called_name(call) != "get_exchange":
                continue
            private = [kw for kw in call.keywords if kw.arg == "private"]
            asks_private = call.args or any(not (isinstance(kw.value, ast.Constant) and kw.value.value is False) for kw in private)
            assert not asks_private, f"{path.relative_to(ROOT)}:{call.lineno} asks for private mode"


@check
def code_never_moves_money_out():
    for path in python_files():
        for call in calls(ast.parse(path.read_text())):
            name = called_name(call) or ""
            assert name.lower() not in MONEY_OUT, f"{path.relative_to(ROOT)}:{call.lineno} calls {name}()"


@check
def shared_commands_use_only_the_standard_library():
    stdlib = {Path(sysconfig.get_paths()[key]).resolve() for key in ("stdlib", "platstdlib")}
    tree = ast.parse((ROOT / "tools" / "project.py").read_text())
    modules = set()
    for node in ast.walk(tree):
        if isinstance(node, ast.Import):
            modules.update(alias.name.split(".")[0] for alias in node.names)
        elif isinstance(node, ast.ImportFrom) and node.level == 0 and node.module:
            modules.add(node.module.split(".")[0])
    for module in sorted(modules - {"__future__"}):
        spec = importlib.util.find_spec(module)
        assert spec is not None, f"tools/project.py imports {module}, which is not installed"
        origin = spec.origin or ""
        builtin = origin in ("built-in", "frozen")
        in_stdlib = any(folder in Path(origin).resolve().parents for folder in stdlib) and "site-packages" not in origin
        assert builtin or in_stdlib, f"tools/project.py imports {module} from outside the standard library ({origin})"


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
