"""
tests/test_project.py — checks tools/project.py, the shared commands.

Battery protocol (PROJECT_GUIDE.md, "La batterie"): print one PASS or FAIL
line per check, and exit non-zero when any check failed.
Run it alone with:  python3 tools/project.py test project
"""

from __future__ import annotations

import atexit
import contextlib
import importlib.util
import io
import json
import shutil
import sys
import tempfile
import traceback
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
_spec = importlib.util.spec_from_file_location("project", ROOT / "tools" / "project.py")
project = importlib.util.module_from_spec(_spec)
sys.modules["project"] = project
_spec.loader.exec_module(project)

CHECKS = []


def check(function):
    CHECKS.append(function)
    return function


def make_repo(files: dict[str, str]) -> Path:
    """A throwaway repo folder holding `files`; each suite runs side by side, so never share paths."""
    root = Path(tempfile.mkdtemp(prefix="project-test-"))
    atexit.register(shutil.rmtree, root, ignore_errors=True)
    for name, text in files.items():
        path = root / name
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(text)
    return root


def run_main(argv: list[str], root: Path) -> tuple[int, str]:
    out = io.StringIO()
    with contextlib.redirect_stdout(out):
        code = project.main(argv, root=root)
    return code, out.getvalue()


def suite_printing(text: str, exit_code: int = 0) -> str:
    return f"import sys\nprint({text!r})\nsys.exit({exit_code})\n"


CHANGELOG = """# Changelog

Preamble text.

## Unreleased

- unreleased note about apples

## v2 - Second release

- added bananas

## v1 - First release

- added apples
"""


@check
def suite_names_resolve_in_all_three_forms():
    root = make_repo({"tests/test_alpha.py": "", "tests/test_beta.sh": "", "tests/helper.py": ""})
    alpha = root / "tests" / "test_alpha.py"
    for name in ("alpha", "test_alpha", "test_alpha.py", "tests/test_alpha.py"):
        assert project.resolve_suites(root, name) == [alpha], name
    assert project.resolve_suites(root, "beta") == [root / "tests" / "test_beta.sh"]
    assert project.resolve_suites(root, "helper") == []
    assert project.resolve_suites(root, "gamma") == []


@check
def only_test_files_with_known_suffixes_are_suites():
    root = make_repo({
        "tests/test_b.py": "", "tests/test_a.sh": "", "tests/test_c.txt": "",
        "tests/helper.py": "", "tests/test_d.mjs": "",
    })
    assert [suite.name for suite in project.find_suites(root)] == ["test_a.sh", "test_b.py", "test_d.mjs"]


@check
def passing_suite_counts_pass_tokens():
    line = project.PASS_TOKEN + "one\n" + project.PASS_TOKEN + "two"
    root = make_repo({"tests/test_ok.py": suite_printing(line)})
    result = project.run_suite(root, root / "tests" / "test_ok.py")
    assert result.ok and result.passes == 2 and result.exit_code == 0, result


@check
def fail_token_fails_a_suite_even_with_exit_zero():
    root = make_repo({"tests/test_bad.py": suite_printing(project.FAIL_TOKEN + "broken")})
    result = project.run_suite(root, root / "tests" / "test_bad.py")
    assert not result.ok and result.exit_code == 0, result


@check
def non_zero_exit_fails_a_suite():
    root = make_repo({"tests/test_crash.py": suite_printing("no tokens", exit_code=3)})
    result = project.run_suite(root, root / "tests" / "test_crash.py")
    assert not result.ok and result.exit_code == 3, result


@check
def missing_interpreter_fails_instead_of_skipping():
    root = make_repo({"tests/test_web.js": "console.log('hi')\n"})
    real_which = project.shutil.which
    project.shutil.which = lambda name: None
    try:
        result = project.run_suite(root, root / "tests" / "test_web.js")
    finally:
        project.shutil.which = real_which
    assert not result.ok and result.exit_code is None and "node is not installed" in result.output, result


@check
def shell_suites_run_with_bash():
    root = make_repo({"tests/test_shell.sh": "echo '" + project.PASS_TOKEN + "shell'\n"})
    result = project.run_suite(root, root / "tests" / "test_shell.sh")
    if shutil.which("bash"):
        assert result.ok and result.passes == 1, result
    else:
        assert not result.ok and "bash is not installed" in result.output, result


@check
def battery_reports_failures_and_keeps_their_log():
    root = make_repo({
        "tests/test_a.py": suite_printing(project.PASS_TOKEN + "fine"),
        "tests/test_b.py": suite_printing("boom", exit_code=1),
    })
    code, out = run_main(["test"], root)
    assert code == 1, out
    assert out.index("test_a.py") < out.index("test_b.py"), out
    assert "2 suites, 1 failed, 1 checks passed." in out, out
    assert (root / ".cache" / "test-logs" / "test_b.py.log").read_text().strip() == "boom"
    assert project.PASS_TOKEN not in out and project.FAIL_TOKEN not in out, "tokens leaked into labels"


@check
def single_suite_gives_one_line_and_unknown_name_fails():
    root = make_repo({"tests/test_a.py": suite_printing(project.PASS_TOKEN + "fine")})
    code, out = run_main(["test", "a"], root)
    assert code == 0 and len(out.strip().splitlines()) == 1 and out.startswith("ok"), out
    code, out = run_main(["test", "zzz"], root)
    assert code == 1 and "No suite matches" in out, out


@check
def empty_battery_fails():
    code, out = run_main(["test"], make_repo({}))
    assert code == 1 and "No test suites found" in out, out


@check
def changelog_parsing_skips_unreleased():
    entries = project.parse_changelog(CHANGELOG)
    assert [(entry["version"], entry["title"]) for entry in entries] == [("v2", "Second release"), ("v1", "First release")]


@check
def history_lists_searches_and_prints_one_version():
    root = make_repo({"CHANGELOG.md": CHANGELOG})
    code, out = run_main(["history"], root)
    assert code == 0 and out.splitlines() == ["v2 - Second release", "v1 - First release"], out
    code, out = run_main(["history", "--limit", "1"], root)
    assert out.splitlines() == ["v2 - Second release"], out
    code, out = run_main(["history", "--search", "APPLES"], root)
    assert code == 0 and out.splitlines() == ["v1 - First release"], out
    code, out = run_main(["history", "--version", "1"], root)
    assert code == 0 and out.splitlines() == ["## v1 - First release", "", "- added apples"], out
    code, out = run_main(["history", "--version", "v2", "--lines", "1"], root)
    assert out.splitlines()[0] == "## v2 - Second release" and "more lines" in out, out
    code, out = run_main(["history", "--version", "v9"], root)
    assert code == 1, out


@check
def history_without_changelog_fails():
    code, out = run_main(["history"], make_repo({}))
    assert code == 1 and "CHANGELOG.md not found" in out, out


@check
def setup_with_nothing_declared_succeeds():
    root = make_repo({})
    for argv in (["setup"], ["setup", "--check"]):
        code, out = run_main(argv, root)
        assert code == 0 and "nothing to install" in out, out
    assert not (root / ".cache").exists()


@check
def setup_check_reports_without_installing():
    root = make_repo({"requirements.txt": "ccxt>=4.3\n"})
    code, out = run_main(["setup", "--check"], root)
    assert code == 1 and ".venv does not exist yet" in out, out
    assert not (root / ".venv").exists()


@check
def setup_notices_a_changed_manifest():
    root = make_repo({"requirements.txt": "ccxt>=4.3\n"})
    python = project.venv_python(root)
    python.parent.mkdir(parents=True)
    python.write_text("")  # stands in for an existing .venv
    (root / ".cache").mkdir()
    (root / ".cache" / "setup-stamp.json").write_text(json.dumps(project.fingerprint(root)))
    code, out = run_main(["setup", "--check"], root)
    assert code == 0 and "up to date" in out, out
    (root / "requirements.txt").write_text("ccxt>=4.4\n")
    code, out = run_main(["setup", "--check"], root)
    assert code == 1 and "requirements.txt changed" in out, out


def main() -> int:
    failed = 0
    for function in CHECKS:
        try:
            function()
            print(project.PASS_TOKEN + function.__name__)
        except Exception:
            failed += 1
            print(project.FAIL_TOKEN + function.__name__)
            traceback.print_exc(file=sys.stdout)
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())
