#!/usr/bin/env python3
"""Is this product finished, or only good-looking? Read-only; standard library only.

Usage: check_ready.py [PROJECT] [--kind site|app|service|package]
Each FAIL says what is missing. Something that does not apply is written in docs/launch.md as `skip <key>: <reason>`.
Exit status is 1 while anything fails.
"""
import argparse, json, os, re, subprocess, sys
from pathlib import Path

ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
ap.add_argument("project", nargs="?", default=".")
ap.add_argument("--kind", choices=["site", "app", "service", "package"], default="site")
a = ap.parse_args()
root = Path(a.project).resolve()
if not root.is_dir():
    sys.exit(f"no such folder: {root}")

SKIP = {"node_modules", ".git", "dist", "build", "out", ".next", ".open-next", ".venv", "venv", ".tmp", ".astro", "Pods",
        "target", ".terraform", ".gradle", "DerivedData", ".wrangler", "vendor"}
TEXT = {".md", ".json", ".jsonc", ".toml", ".yml", ".yaml", ".tf", ".ts", ".tsx", ".js", ".jsx", ".mjs", ".cjs", ".css", ".astro",
        ".vue", ".svelte", ".html", ".py", ".sh", ".swift", ".kt", ".txt", ".rs", ".go"}
files, text = [], {}
for d, dirs, names in os.walk(root):
    dirs[:] = [x for x in dirs if x not in SKIP]
    for n in names:
        p = Path(d, n)
        rel = p.relative_to(root).as_posix()
        files.append(rel)
        if p.suffix in TEXT and p.stat().st_size < 600_000 and "lock" not in n:
            text[rel] = p.read_text("utf-8", "replace")

def doc(name): return text.get(f"docs/{name}.md", "")
def named(pattern): return [f for f in files if re.search(pattern, f, re.I)]
def grep(pattern, where=r"."): return [f for f, t in text.items() if re.search(where, f, re.I) and re.search(pattern, t, re.I)]

waived = dict(re.findall(r"^[\s*-]*skip\s+`?([a-z-]+)`?\s*:\s*(\S.*)$", doc("launch"), re.M | re.I))
bad = 0
def check(key, ok, need, kinds=("site", "app", "service", "package")):
    global bad
    if a.kind not in kinds: return
    if ok: print(f"PASS  {key}")
    elif key in waived: print(f"SKIP  {key}: {waived[key]}")
    else:
        bad += 1
        print(f"FAIL  {key}: {need}")

rows = [l for l in doc("growth").splitlines() if re.match(r"\s*(\||[-*]|\d+\.)", l) and re.search(r"/[\w\-\[\]{}/]*|title|subtitle|keyword", l)]
code = r"\.(css|scss|ts|tsx|js|jsx|mjs|astro|vue|svelte|swift|kt|html)$"
budgets = named(r"budgets?\.(json|toml|ya?ml|ts|js|mjs)$|lighthouserc")
users = [f for f in text if f not in budgets and not f.endswith(".md") and any(Path(b).name in text[f] or Path(b).stem in text[f] for b in budgets)]
tests = named(r"(^|/)(tests?|__tests__|e2e)/|\.(test|spec)\.|Tests?\.(swift|kt)$|_test\.(go|py)$")
ci = named(r"^\.github/workflows/.*\.ya?ml$|^\.gitlab-ci\.yml$")

check("alternatives", len(doc("alternatives").encode()) > 300, "docs/alternatives.md: who already does this, what to borrow, what to avoid")
check("name", re.search(r"domain|域名", doc("brand"), re.I) and re.search(r"20\d\d-\d\d-\d\d", doc("brand")),
      "docs/brand.md: run check_name.py for the name; record same-name products, domains and the date")
check("search-phrases", len(rows) >= 8, f"docs/growth.md: at least 8 phrases people search for, each with the page or field that answers it (found {len(rows)})", ("site", "app"))
check("crawler-policy", re.search(r"GPTBot|training|crawler|训练|抓取", doc("growth") + "".join(text[f] for f in named(r"robots")), re.I),
      "choose which AI crawlers may read the site; state it in robots.txt and docs/growth.md", ("site",))
consoles = [l for l in (doc("launch") + "\n" + doc("growth")).splitlines() if re.search(r"20\d\d-\d\d-\d\d", l)]
check("search-consoles", all(any(re.search(n, l, re.I) for l in consoles) for n in ("search console", "bing")),
      "docs/launch.md: a line with a date each for Google Search Console and Bing: the account, the sitemap and what the console says", ("site",))
check("one-owner", named(r"product\.json$") and named(r"tokens\.(json|css|ts)$"), "product.json owns name and address, tokens own colours and type")
HEX = r"#[0-9a-f]{6}\b"
owned = {h for f in named(r"tokens\.(json|css|ts)$") for h in re.findall(HEX, text.get(f, "").lower())} - {"#ffffff", "#000000"}
copies = {f: owned & set(re.findall(HEX, t.lower())) for f, t in text.items() if re.search(r"\.(css|scss|astro|tsx?|jsx?|mjs|vue|svelte|swift|kt)$", f)
          and not re.search(r"tokens|(^|/)(tests?|public)/|\.(test|spec)\.", f) and "generated" not in t[:400].lower()}
copies = [f"{f} ({', '.join(sorted(c)[:2])})" for f, c in copies.items() if c]
check("colour-copies", not copies, f"token colours typed again in {'; '.join(copies[:4])}: import or generate them", ("site", "app"))
check("reduced-motion", grep(r"prefers-reduced-motion|reduceMotion|ANIMATOR_DURATION", code), "movement that respects the reduced-motion setting", ("site", "app"))
check("page-changes", grep(r"@view-transition|ClientRouter|<ViewTransition|AnimatePresence", code), "moving from page to page is animated (motion.md)", ("site",))
check("dark-mode", grep(r"prefers-color-scheme|data-theme|colorScheme|isSystemInDarkTheme", code), "a designed dark mode", ("site", "app"))
check("tests", tests, "tests for the main job and the facts")
check("ci", ci, "a workflow that builds, tests and runs the checks on every change")
check("budgets", budgets and users, "a budgets file (load time, size, main action) that a test or CI step reads and fails on")
check("measured", grep(r"web-vitals|PerformanceObserver|Server-Timing|performance\.mark|os_signpost|MetricKit|Trace\.begin|histogram|total_ms|duration_ms|analytics_engine", code + r"|\.(py|rs|go)$"),
      "real use is measured (observability.md): page or launch time and the main action, without personal data", ("site", "app", "service"))
waiting = grep(r"lorem ipsum|coming soon|will (?:be|appear|be added) (?:here|when)|TBD\b|即将上线|稍后补|敬请期待", r"(^|/)(src|app|pages|public|content|brand)/.*\.(astro|tsx?|jsx?|mjs|vue|svelte|html|json|md)$")
check("no-placeholders", not waiting, f"text that waits for later in {', '.join(waiting[:4])}: remove it, or make the page true without it", ("site", "app"))
tf = named(r"\.tf$")
check("infra", tf and named(r"wrangler\.(jsonc?|toml)$|vercel\.json|Dockerfile|fly\.toml"),
      "host config, plus DNS and rules as OpenTofu that validates (infra.md has a start). Nothing is applied", ("site", "service"))
check("assumptions", doc("assumptions") or doc("scope"), "docs/assumptions.md: what was decided for the user, and how to change it")
check("user-steps", len(doc("launch").encode()) > 200, "docs/launch.md: what is done with its evidence, what only the user can do, and how to roll back")
try:
    dirty = subprocess.run(["git", "status", "--short"], cwd=root, capture_output=True, text=True, timeout=20)
    if dirty.returncode == 0 and dirty.stdout.strip(): print(f"NOTE  {len(dirty.stdout.splitlines())} uncommitted files")
except (OSError, subprocess.TimeoutExpired): pass
print(f"\n{bad} missing. This finds what is absent, not what is weak: read each file once as its user.")
sys.exit(bool(bad))
