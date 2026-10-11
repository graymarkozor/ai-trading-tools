"""
tests/test_method_files.py — the method files say true things.

Checks that links between Markdown files resolve, that the paths named in
PROJECT_GUIDE.md ("Ce projet") exist, and that the hook, the CI, the pull
request template and the indexes of docs/templates/ and designs/ match what
the guide describes.
Battery protocol: one PASS or FAIL line per check, non-zero exit on failure.
Run it alone with:  python3 tools/project.py test method_files
"""

from __future__ import annotations

import json
import os
import re
import sys
import traceback
from pathlib import Path
from urllib.parse import unquote

ROOT = Path(__file__).resolve().parent.parent
PASS_TOKEN = "  " + "PASS" + "  "
FAIL_TOKEN = "  " + "FAIL" + "  "
SKIP_DIRS = {".git", ".venv", "venv", "node_modules", ".cache", "__pycache__"}
# A Markdown link target: plain, or <in angle brackets> when it holds spaces.
LINK = re.compile(r"\[[^\]\n]*\]\((<[^>\n]+>|[^)\s]+)\)")


def link_targets(text: str) -> list[str]:
    """Link targets as file paths: brackets removed, %20 and friends decoded."""
    return [unquote(target.strip("<>")) for target in LINK.findall(text)]

CHECKS = []


def check(function):
    CHECKS.append(function)
    return function


def markdown_files():
    for folder, dirs, files in os.walk(ROOT):
        dirs[:] = sorted(d for d in dirs if d not in SKIP_DIRS)
        for name in sorted(files):
            if name.endswith(".md"):
                yield Path(folder) / name


def without_code_blocks(text: str) -> str:
    return re.sub(r"```.*?```", "", text, flags=re.S)


@check
def relative_markdown_links_resolve():
    broken = []
    for path in markdown_files():
        for target in link_targets(without_code_blocks(path.read_text())):
            if re.match(r"^[a-z]+:", target) or target.startswith("#"):
                continue  # web, mail and same-page links
            if not (path.parent / target.split("#")[0]).exists():
                broken.append(f"{path.relative_to(ROOT)} -> {target}")
    assert not broken, "broken links: " + "; ".join(broken)


@check
def paths_in_the_project_section_exist():
    guide = (ROOT / "PROJECT_GUIDE.md").read_text()
    section = guide.split("## Ce projet", 1)[1].split("### Invariants du projet", 1)[0]
    rows = [line for line in section.splitlines() if line.startswith("| ") and not line.startswith("| ---")]
    missing = []
    for row in rows[1:]:  # rows[0] is the header
        for name in row.split("|")[1].split(","):
            name = name.strip()
            if name and not (ROOT / name).exists():
                missing.append(name)
    assert len(rows) > 1, "the path table of 'Ce projet' was not found"
    assert not missing, "paths named in 'Ce projet' do not exist: " + ", ".join(missing)


@check
def session_start_hook_runs_setup():
    settings = json.loads((ROOT / ".claude" / "settings.json").read_text())
    commands = [hook["command"] for entry in settings["hooks"]["SessionStart"] for hook in entry["hooks"]]
    assert commands == ["$CLAUDE_PROJECT_DIR/.claude/hooks/session-start.sh"], commands
    script = ROOT / ".claude" / "hooks" / "session-start.sh"
    assert os.access(script, os.X_OK), "session-start.sh must be executable"
    assert "python3 tools/project.py setup" in script.read_text()


@check
def ci_runs_setup_then_the_battery_on_every_push():
    workflow = (ROOT / ".github" / "workflows" / "battery.yml").read_text()
    assert re.search(r"^on:\s*\n\s+push:", workflow, flags=re.M), "the battery must run on push"
    setup, test = workflow.find("tools/project.py setup"), workflow.find("tools/project.py test")
    assert 0 <= setup < test, "the CI must run setup, then test"


@check
def pull_request_template_asks_for_every_handoff_field():
    template = (ROOT / ".github" / "pull_request_template.md").read_text()
    fields = ["Responsable", "Branche et SHA de base", "Fichiers et symboles visés", "audit",
              "Dépendances", "État", "SHA testé", "Commandes et résultats", "Simulé", "Manques"]
    missing = [field for field in fields if field not in template]
    assert not missing, "missing fields: " + ", ".join(missing)


@check
def template_index_lists_every_template():
    folder = ROOT / "docs" / "templates"
    index = (folder / "README.md").read_text()
    missing = [p.name for p in folder.iterdir() if p.name != "README.md" and f"({p.name})" not in index]
    assert not missing, "docs/templates/README.md does not link: " + ", ".join(missing)


@check
def design_index_lists_every_brief_and_the_data_parses():
    folder = ROOT / "designs"
    linked = set(link_targets((folder / "README.md").read_text()))
    files = [p.name for p in folder.iterdir() if p.is_file() and p.name != "README.md"]
    missing = [name for name in files if name not in linked]
    assert not missing, "designs/README.md does not link: " + ", ".join(missing)
    data = json.loads((folder / "donnees-exemple.json").read_text())
    ranks = [bot["rank_by_sharpe"] for bot in data["ranked_bots"]]
    assert ranks == list(range(1, len(ranks) + 1)), "ranked_bots must be sorted by rank"
    assert all(bot["days_live"] < 90 for bot in data["provisional_bots"]), "provisional bots have fewer than 90 days"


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
