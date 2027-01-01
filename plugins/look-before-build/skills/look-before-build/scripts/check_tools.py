#!/usr/bin/env python3
"""Report which tools a search for prior art can use on this machine. Read-only: installs and changes nothing.

Usage: check_tools.py [--json]
Exit 0: everything required is present. Exit 1: something required is missing.
"""
import argparse
import json
import shutil
import subprocess

REACH_GUIDE = "https://raw.githubusercontent.com/Panniantong/Agent-Reach/main/docs/install.md"
REACH_CHANNELS = ("xiaohongshu", "twitter", "reddit", "youtube")


def run(*cmd):
    try:
        r = subprocess.run(cmd, capture_output=True, text=True, timeout=20)
        return r.returncode, r.stdout
    except (OSError, subprocess.TimeoutExpired):
        return 1, ""


def reach():
    """Agent Reach and the state it last recorded for each channel; makes no network request."""
    if not shutil.which("agent-reach"):
        return [("agent-reach", "recommended", "missing", f"offer to install it with {REACH_GUIDE} (not from PyPI)")]
    code, text = run("agent-reach", "doctor", "--text")
    if code or not text.strip():
        return [("agent-reach", "recommended", "problem", "run: agent-reach doctor --text")]
    state = {p[0]: p[1] for p in ([w[1], w[0]] for w in map(str.split, text.splitlines()) if len(w) > 1)}
    rows = [("agent-reach", "recommended", "ok", "")]
    for c in REACH_CHANNELS:
        s = state.get(c, "unknown")
        hint = {"not_added": f"agent-reach add {c}"}.get(s, "" if s in ("ok", "working", "verified") else f"agent-reach check {c} --text")
        rows.append((f"  {c}", "optional", s, hint))
    return rows


def main():
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("--json", action="store_true")
    a = ap.parse_args()
    want = [("python3", "required", "https://python.org"), ("gh", "recommended", "https://cli.github.com")]
    rows = [(n, need, "ok" if shutil.which(n) else "missing", "" if shutil.which(n) else hint) for n, need, hint in want]
    rows += reach()
    if a.json:
        print(json.dumps([dict(zip(("tool", "need", "state", "next"), r)) for r in rows], indent=1))
    else:
        for r in rows:
            print(f"{r[0]:<15}{r[1]:<13}{r[2]:<12}{r[3]}".rstrip())
    return int(any(need == "required" and state == "missing" for _, need, state, _ in rows))


if __name__ == "__main__":
    raise SystemExit(main())
