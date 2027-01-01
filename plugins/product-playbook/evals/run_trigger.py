#!/usr/bin/env python3
"""Load the plugins in an isolated project, without the user's own skills, and see which skill `claude -p` opens.

Usage: run_trigger.py PLUGINS_DIR QUERIES.json WORKDIR [--runs 3] [--workers 6] [--model ID]
Counts a run as triggered if the skill is opened within the first few tool calls.
"""
import argparse, collections, json, os, shutil, subprocess, threading
from concurrent.futures import ThreadPoolExecutor

p = argparse.ArgumentParser()
p.add_argument("skill"); p.add_argument("queries"); p.add_argument("work")
p.add_argument("--runs", type=int, default=3); p.add_argument("--workers", type=int, default=6)
p.add_argument("--model", default="claude-opus-5-6"); p.add_argument("--calls", type=int, default=5)
p.add_argument("--timeout", type=int, default=75)
a = p.parse_args()
dst = os.path.join(a.work, ".plugin")  # rebuilt each run; holds only a copy without the answers in evals/
shutil.rmtree(dst, ignore_errors=True)
shutil.copytree(a.skill, dst, ignore=shutil.ignore_patterns("evals"))
DIRS = [os.path.join(dst, d) for d in sorted(os.listdir(dst)) if os.path.isdir(os.path.join(dst, d, "skills"))]
OURS = [s for d in DIRS for s in os.listdir(os.path.join(d, "skills"))]
env = {k: v for k, v in os.environ.items() if k != "CLAUDECODE"}

def one(q):
    proc = subprocess.Popen(["claude", "-p", q, "--output-format", "stream-json", "--verbose", "--model", a.model,
        "--strict-mcp-config", "--setting-sources", "project", *[x for d in DIRS for x in ("--plugin-dir", d)], "--permission-mode", "default", "--disallowedTools", "Write,Edit,NotebookEdit,Agent,Workflow"],
        cwd=a.work, env=env, stdin=subprocess.DEVNULL, stdout=subprocess.PIPE, stderr=subprocess.DEVNULL, text=True)
    timer = threading.Timer(a.timeout, proc.kill); timer.start()
    seen = []
    try:
        for line in proc.stdout:
            try: e = json.loads(line)
            except ValueError: continue
            if e.get("type") == "result": return False, seen, "answered"
            if e.get("type") != "assistant": continue
            for c in e["message"].get("content", []):
                if c.get("type") != "tool_use": continue
                blob = json.dumps(c.get("input", {}))
                seen.append(c["name"] + (":" + c["input"].get("skill", "") if c["name"] == "Skill" else ""))
                hit = [s for s in OURS if c["name"] == "Skill" and s in blob]
                if hit: return True, seen, hit[0]
            if len(seen) >= a.calls: return False, seen, "other tools"
        return False, seen, "timeout or exit"
    finally:
        timer.cancel(); proc.kill(); proc.wait()

qs = json.load(open(a.queries)); out = collections.defaultdict(list)
with ThreadPoolExecutor(a.workers) as ex:
    futs = [(q["query"], ex.submit(one, q["query"])) for q in qs for _ in range(a.runs)]
    for q, f in futs: out[q].append(f.result())
ok = 0
for q in qs:
    r = out[q["query"]]; hits = sum(x[0] for x in r); right = sum(x[2] in q.get("skill", "").split("|") for x in r if x[0]); good = (right * 2 > len(r)) if q["should_trigger"] else hits * 2 <= len(r); ok += good
    print("PASS" if good else "FAIL", f"{hits}/{len(r)}", "want" if q["should_trigger"] else "not ", q["query"][:60], [x[2] for x in r])
print(f"{ok}/{len(qs)} prompts correct")
